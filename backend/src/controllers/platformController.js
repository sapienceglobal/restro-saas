import dns from 'dns/promises';
import Stripe from 'stripe';
import PlatformTenant from '../models/PlatformTenant.js';
import PlatformInvoice from '../models/PlatformInvoice.js';
import User from '../models/User.js';
import AuditLog from '../models/AuditLog.js';
import asyncHandler from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import * as res from '../utils/responseFormatter.js';
import {
  getCacheStats,
  getCachedTenant,
  getTenantModel,
  normalizeTenantId,
  resolveTenantFromHost,
  upsertTenantCache
} from '../utils/tenant.js';
import {
  PLAN_ENTITLEMENTS,
  PLAN_MRR,
  checkSubdomainAvailability,
  provisionTenant,
  sanitizeSlug,
  signTenantJwt
} from '../services/provisioningService.js';
import { logAuditEvent } from '../utils/auditLogger.js';

const resolveTargetTenant = async (identifier, byDomain = false) => {
  if (!identifier) return null;
  const raw = String(identifier).trim().toLowerCase();

  if (byDomain || raw.startsWith('__domain__')) {
    const domain = raw.replace(/^__domain__/, '').replace(/:\d+$/, '');
    const cachedHost = resolveTenantFromHost(domain);
    if (cachedHost) return cachedHost;
    return PlatformTenant.findOne({ customDomain: domain }).lean();
  }

  const slug = normalizeTenantId(raw);
  const cached = getCachedTenant(slug);
  if (cached) return cached;
  return PlatformTenant.findOne({ $or: [{ tenantId: slug }, { subdomain: slug }] }).lean();
};

export const checkSubdomain = asyncHandler(async (req, response) => {
  const result = await checkSubdomainAvailability(req.query.subdomain || '');
  res.success(response, { data: result });
});

export const onboardRestaurant = asyncHandler(async (req, response) => {
  const result = await provisionTenant(req.body);

  const isHttps = Boolean(req.secure || req.headers['x-forwarded-proto'] === 'https');
  const secureCookie = process.env.COOKIE_SECURE === 'true' ||
    (process.env.COOKIE_SECURE !== 'false' && process.env.NODE_ENV === 'production' && isHttps);

  response.cookie('token', result.token, {
    httpOnly: true,
    secure: secureCookie,
    sameSite: secureCookie ? 'none' : 'lax',
    expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    path: '/'
  });

  const platformDomain = process.env.PLATFORM_DOMAIN || 'sapienceresto.local';
  res.created(response, {
    data: {
      ...result,
      urls: {
        pathUrl: `/site/${result.tenant.tenantId}/homepage`,
        subdomainHost: `${result.tenant.subdomain}.localhost:3000`,
        productionSubdomain: `https://${result.tenant.subdomain}.${platformDomain}`,
        adminUrl: '/merchant-admin/dashboard'
      }
    },
    message: `Restaurant '${result.tenant.name}' provisioned successfully`
  });
});

export const lookupMerchantByEmail = asyncHandler(async (req, response) => {
  const email = String(req.body.email || '').toLowerCase().trim();
  if (!email) throw new AppError('Email is required', 400);

  // Check Control Plane Super Admin first
  const adminUser = await User.findOne({ email, role: 'admin' }).select('_id name email role').lean();
  if (adminUser) {
    return res.success(response, {
      data: { tenantId: 'marketplace', role: 'admin', name: 'Sapience Control Plane' }
    });
  }

  const tenant = await PlatformTenant.findOne({ ownerEmail: email })
    .select('tenantId subdomain name subscriptionStatus themeConfig.themeId')
    .lean();

  if (!tenant) {
    throw new AppError('No restaurant account found for that email address', 404);
  }

  return res.success(response, {
    data: {
      tenantId: tenant.tenantId,
      subdomain: tenant.subdomain,
      name: tenant.name,
      subscriptionStatus: tenant.subscriptionStatus,
      role: 'merchant'
    }
  });
});

export const getPublicStorefront = asyncHandler(async (req, response) => {
  const { identifier } = req.params;
  const byDomain = req.query.by === 'domain';

  const tenant = await resolveTargetTenant(identifier, byDomain);
  if (!tenant) {
    throw new AppError('Restaurant storefront not found', 404);
  }
  if (tenant.subscriptionStatus === 'suspended') {
    throw new AppError('This restaurant storefront is temporarily unavailable', 403);
  }

  upsertTenantCache(tenant);

  const Restaurant = getTenantModel(tenant.tenantId, 'Restaurant');
  const Category = getTenantModel(tenant.tenantId, 'Category');
  const MenuItem = getTenantModel(tenant.tenantId, 'MenuItem');

  const restaurant = await Restaurant.findById(tenant.restaurantId).lean()
    || await Restaurant.findOne({ tenantId: tenant.tenantId }).lean();

  if (!restaurant) {
    throw new AppError('Restaurant profile missing in tenant database', 404);
  }

  const [categories, items] = await Promise.all([
    Category.find({ restaurantId: restaurant._id, isActive: true }).sort({ sortOrder: 1 }).lean(),
    MenuItem.find({ restaurantId: restaurant._id, isAvailable: true }).sort({ sortOrder: 1 }).lean()
  ]);

  res.success(response, {
    data: {
      tenant,
      restaurant,
      categories,
      items
    }
  });
});

export const getMobileWhiteLabelConfig = asyncHandler(async (req, response) => {
  const tenant = await resolveTargetTenant(req.params.tenantId, false);
  if (!tenant) throw new AppError('Tenant not found', 404);

  res.success(response, {
    data: {
      tenantId: tenant.tenantId,
      appName: tenant.name,
      bundleIdSuggestion: `com.sapience.${tenant.tenantId.replace(/[^a-z0-9]/g, '')}`,
      cuisine: tenant.cuisine,
      themeConfig: tenant.themeConfig,
      contact: tenant.contact,
      entitlements: tenant.entitlements,
      apiHeaders: { 'x-tenant-id': tenant.tenantId }
    }
  });
});

export const getMyStore = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }

  const tenant = await PlatformTenant.findOne({ tenantId }).lean();
  if (!tenant) throw new AppError('Tenant metadata not found', 404);

  const Restaurant = req.getModel('Restaurant');
  const Category = req.getModel('Category');
  const MenuItem = req.getModel('MenuItem');
  const Order = req.getModel('Order');

  const restaurant = await Restaurant.findById(tenant.restaurantId).lean()
    || await Restaurant.findOne({ tenantId }).lean();

  const [categoriesCount, itemsCount, ordersCount, revenueAgg] = await Promise.all([
    Category.countDocuments({ restaurantId: restaurant?._id }),
    MenuItem.countDocuments({ restaurantId: restaurant?._id }),
    Order.countDocuments({ restaurantId: restaurant?._id }),
    Order.aggregate([
      { $match: { restaurantId: restaurant?._id } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ])
  ]);

  res.success(response, {
    data: {
      tenant,
      restaurant,
      stats: {
        categoriesCount,
        itemsCount,
        ordersCount,
        revenue: Number((revenueAgg[0]?.total || 0).toFixed(2))
      }
    }
  });
});

export const updateMyStoreTheme = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }

  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant) throw new AppError('Tenant not found', 404);

  const {
    name,
    cuisine,
    tagline,
    headline,
    sub,
    contact,
    themeConfig = {}
  } = req.body;

  if (name) tenant.name = name.trim();
  if (cuisine) tenant.cuisine = cuisine.trim();
  if (tagline !== undefined) tenant.tagline = tagline;
  if (headline !== undefined) tenant.headline = headline;
  if (sub !== undefined) tenant.sub = sub;
  if (contact) {
    tenant.contact = { ...(tenant.contact?.toObject?.() || tenant.contact || {}), ...contact };
  }

  tenant.themeConfig = {
    ...(tenant.themeConfig?.toObject?.() || tenant.themeConfig || {}),
    ...themeConfig
  };
  await tenant.save();

  const Restaurant = req.getModel('Restaurant');
  const restaurant = await Restaurant.findById(tenant.restaurantId) || await Restaurant.findOne({ tenantId });
  if (restaurant) {
    if (name) restaurant.name = tenant.name;
    if (cuisine) restaurant.cuisine = tenant.cuisine;
    if (sub !== undefined) restaurant.description = tenant.sub;
    if (contact?.address) restaurant.address = contact.address;
    if (contact?.phone) restaurant.phone = contact.phone;
    restaurant.themeConfig = {
      ...(restaurant.themeConfig?.toObject?.() || restaurant.themeConfig || {}),
      templateId: tenant.themeConfig.themeId || 'masala',
      primaryColor: tenant.themeConfig.primaryColor || restaurant.themeConfig?.primaryColor || '#7A1420',
      secondaryColor: tenant.themeConfig.darkColor || restaurant.themeConfig?.secondaryColor || '#1B0D0A',
      accentColor: tenant.themeConfig.accentColor || restaurant.themeConfig?.accentColor || '#F2B33D',
      fontFamily: tenant.themeConfig.bodyFont || restaurant.themeConfig?.fontFamily || 'Inter',
      heroTitle: tenant.headline || restaurant.themeConfig?.heroTitle || '',
      heroSubtitle: tenant.sub || restaurant.themeConfig?.heroSubtitle || '',
      logoUrl: tenant.themeConfig.logoUrl !== undefined ? tenant.themeConfig.logoUrl : (restaurant.themeConfig?.logoUrl || ''),
      bannerUrl: tenant.themeConfig.heroBannerUrl !== undefined ? tenant.themeConfig.heroBannerUrl : (restaurant.themeConfig?.bannerUrl || '')
    };
    if (tenant.themeConfig.logoUrl !== undefined && tenant.themeConfig.logoUrl) {
      restaurant.logo = tenant.themeConfig.logoUrl;
    }
    await restaurant.save();
  }

  upsertTenantCache(tenant);

  res.success(response, {
    data: { tenant: tenant.toObject(), restaurant: restaurant?.toObject?.() || restaurant },
    message: 'Store theme published live'
  });
});

export const updateMyStoreDomain = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }

  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant) throw new AppError('Tenant not found', 404);

  const { customDomain, subdomain } = req.body;

  if (subdomain && sanitizeSlug(subdomain) !== tenant.subdomain) {
    const check = await checkSubdomainAvailability(subdomain);
    if (!check.available) throw new AppError(check.reason, 409);
    tenant.subdomain = check.normalized;
  }

  if (customDomain !== undefined) {
    const clean = customDomain ? String(customDomain).toLowerCase().trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '') : null;
    if (clean) {
      const domainRe = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
      if (
        !domainRe.test(clean) ||
        clean === 'localhost' ||
        clean.endsWith('.localhost') ||
        clean.endsWith('.sapienceresto.com')
      ) {
        throw new AppError('Please enter a valid domain hostname (e.g. orders.yourrestaurant.com)', 400);
      }
      const taken = await PlatformTenant.findOne({ customDomain: clean, _id: { $ne: tenant._id } }).lean();
      if (taken) throw new AppError('That custom domain is already linked to another restaurant', 409);
    }
    tenant.customDomain = clean;
    tenant.domainStatus = {
      ...(tenant.domainStatus?.toObject?.() || tenant.domainStatus || {}),
      verified: false,
      sslStatus: clean ? 'pending_dns' : 'none'
    };
  }

  await tenant.save();
  upsertTenantCache(tenant);

  res.success(response, {
    data: {
      tenant: tenant.toObject(),
      dnsInstructions: tenant.customDomain ? [
        { type: 'CNAME', host: tenant.customDomain, value: 'shops.sapienceresto.com' },
        { type: 'TXT', host: `_sapience.${tenant.customDomain}`, value: tenant.domainStatus.verificationToken }
      ] : []
    },
    message: 'Domain settings saved'
  });
});

export const verifyMyStoreDomain = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant || !tenant.customDomain) {
    throw new AppError('No custom domain configured for this store', 400);
  }

  let verified = false;
  if (req.body.simulateDevVerify === true && process.env.NODE_ENV !== 'production') {
    verified = true;
  } else {
    try {
      const cnames = await dns.resolveCname(tenant.customDomain);
      if (cnames.some(c => c.toLowerCase().includes('sapienceresto'))) {
        verified = true;
      }
    } catch (_err) {
      verified = false;
    }
  }

  tenant.domainStatus.verified = verified;
  tenant.domainStatus.sslStatus = verified ? 'active' : 'pending_dns';
  if (verified) tenant.domainStatus.verifiedAt = new Date();
  await tenant.save();
  upsertTenantCache(tenant);

  res.success(response, {
    data: tenant.toObject(),
    message: verified ? 'Domain verified & SSL active' : 'DNS CNAME record not pointing to shops.sapienceresto.com yet'
  });
});

// ── Super Admin Control Plane Endpoints ─────────────────────────────────────

export const getSuperOverview = asyncHandler(async (_req, response) => {
  const tenants = await PlatformTenant.find({}).sort({ createdAt: -1 }).lean();

  const statusCounts = { active: 0, trial: 0, past_due: 0, suspended: 0, cancelled: 0 };
  const themeCounts = {};
  let totalMrr = 0;

  for (const t of tenants) {
    statusCounts[t.subscriptionStatus] = (statusCounts[t.subscriptionStatus] || 0) + 1;
    if (t.subscriptionStatus === 'active' || t.subscriptionStatus === 'trial') {
      totalMrr += Number(t.mrr || 0);
    }
    const tid = t.themeConfig?.themeId || 'masala';
    themeCounts[tid] = (themeCounts[tid] || 0) + 1;
  }

  // Aggregate total orders across up to 50 tenant DBs
  let totalCrossTenantOrders = 0;
  let totalCrossTenantGmv = 0;
  const recentOrderStats = await Promise.all(
    tenants.slice(0, 50).map(async (t) => {
      try {
        const Order = getTenantModel(t.tenantId, 'Order');
        const [count, gmvAgg] = await Promise.all([
          Order.countDocuments({}),
          Order.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }])
        ]);
        totalCrossTenantOrders += count;
        totalCrossTenantGmv += gmvAgg[0]?.total || 0;
        return { tenantId: t.tenantId, orders: count, gmv: Number((gmvAgg[0]?.total || 0).toFixed(2)) };
      } catch (_e) {
        return { tenantId: t.tenantId, orders: 0, gmv: 0 };
      }
    })
  );

  res.success(response, {
    data: {
      summary: {
        totalTenants: tenants.length,
        activeTenants: statusCounts.active,
        trialTenants: statusCounts.trial,
        suspendedTenants: statusCounts.suspended,
        pastDueTenants: statusCounts.past_due,
        mrr: totalMrr,
        arr: totalMrr * 12,
        totalOrders: totalCrossTenantOrders,
        totalGmv: Number(totalCrossTenantGmv.toFixed(2))
      },
      themeCounts,
      recentTenants: tenants.slice(0, 10),
      tenantOrderStats: recentOrderStats,
      cacheStats: getCacheStats()
    }
  });
});

export const verifyDomainForCaddy = asyncHandler(async (req, response) => {
  const domain = String(req.query.domain || '').toLowerCase().trim().replace(/:\d+$/, '');
  if (!domain) {
    return response.status(400).json({ allowed: false, reason: 'domain query parameter is required' });
  }

  const platformDomain = (process.env.PLATFORM_DOMAIN || 'sapienceresto.local').toLowerCase();
  // Allow apex / www / admin / api on primary platform domain
  if ([platformDomain, `www.${platformDomain}`, `app.${platformDomain}`, `api.${platformDomain}`, `shops.${platformDomain}`].includes(domain)) {
    return response.status(200).json({ allowed: true, domain, type: 'platform' });
  }

  // Check cached host or DB lookup (subdomain or customDomain)
  let tenant = resolveTenantFromHost(domain);
  if (!tenant) {
    tenant = await PlatformTenant.findOne({ customDomain: domain }).lean();
    if (!tenant && domain.endsWith(`.${platformDomain}`)) {
      const sub = domain.slice(0, -(`.${platformDomain}`).length);
      if (sub) {
        tenant = await PlatformTenant.findOne({ $or: [{ subdomain: sub }, { tenantId: sub }] }).lean();
      }
    }
    if (tenant) upsertTenantCache(tenant);
  }

  if (!tenant || tenant.subscriptionStatus === 'suspended') {
    return response.status(404).json({ allowed: false, domain });
  }

  return response.status(200).json({
    allowed: true,
    tenantId: tenant.tenantId,
    domain,
    sslStatus: tenant.domainStatus?.sslStatus || 'active'
  });
});

export const getScaleHealth = asyncHandler(async (_req, response) => {
  res.success(response, {
    data: {
      cache: getCacheStats(),
      platformDomain: process.env.PLATFORM_DOMAIN || 'sapienceresto.local',
      caddyAskEndpoint: '/api/platform/verify-domain-caddy',
      timestamp: new Date().toISOString()
    }
  });
});

export const listSuperTenants = asyncHandler(async (req, response) => {
  const { q = '', status = '', plan = '' } = req.query;
  const filter = {};
  if (status && status !== 'all') filter.subscriptionStatus = status;
  if (plan && plan !== 'all') filter.plan = plan;
  if (q) {
    const regex = new RegExp(String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { name: regex },
      { tenantId: regex },
      { subdomain: regex },
      { customDomain: regex },
      { ownerEmail: regex },
      { ownerName: regex }
    ];
  }

  const tenants = await PlatformTenant.find(filter).sort({ createdAt: -1 }).lean();
  res.success(response, { data: tenants });
});

export const createSuperTenant = asyncHandler(async (req, response) => {
  const result = await provisionTenant(req.body);
  res.created(response, {
    data: result,
    message: `Tenant '${result.tenant.name}' created`
  });
});

export const updateSuperTenant = asyncHandler(async (req, response) => {
  const tenantId = normalizeTenantId(req.params.tenantId);
  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant) throw new AppError('Tenant not found', 404);

  const { plan, subscriptionStatus, customDomain, domainStatus, entitlements } = req.body;

  if (plan && PLAN_MRR[plan]) {
    tenant.plan = plan;
    tenant.mrr = PLAN_MRR[plan];
  }
  if (subscriptionStatus) tenant.subscriptionStatus = subscriptionStatus;
  if (customDomain !== undefined) {
    tenant.customDomain = customDomain ? String(customDomain).toLowerCase().trim() : null;
  }
  if (domainStatus) {
    tenant.domainStatus = { ...(tenant.domainStatus?.toObject?.() || tenant.domainStatus || {}), ...domainStatus };
  }
  if (entitlements) {
    tenant.entitlements = { ...(tenant.entitlements?.toObject?.() || tenant.entitlements || {}), ...entitlements };
  }

  await tenant.save();
  upsertTenantCache(tenant);

  // Sync status/plan into tenant's Restaurant document
  try {
    const Restaurant = getTenantModel(tenantId, 'Restaurant');
    await Restaurant.updateOne(
      { _id: tenant.restaurantId },
      { $set: { plan: tenant.plan, subscriptionStatus: tenant.subscriptionStatus === 'suspended' ? 'suspended' : tenant.subscriptionStatus === 'trial' ? 'trial' : 'active' } }
    );
  } catch (_e) {}

  res.success(response, { data: tenant.toObject(), message: 'Tenant updated' });
});

export const impersonateTenant = asyncHandler(async (req, response) => {
  const tenantId = normalizeTenantId(req.params.tenantId);
  const tenant = await PlatformTenant.findOne({ tenantId }).lean();
  if (!tenant) throw new AppError('Tenant not found', 404);

  const TenantUser = getTenantModel(tenantId, 'User');
  const owner = await TenantUser.findById(tenant.ownerUserId).select('-password -salt');
  if (!owner) throw new AppError('Merchant owner user not found in tenant DB', 404);

  const token = signTenantJwt(owner, tenantId);

  logAuditEvent({
    req,
    restaurantId: tenant.restaurantId,
    actorType: 'admin',
    actor: { userId: req.user._id, name: req.user.name, email: req.user.email, role: 'admin' },
    event: 'SUPER_ADMIN_IMPERSONATE',
    action: 'IMPERSONATE',
    severity: 'warning',
    message: `Super Admin ${req.user.email} impersonated tenant ${tenantId}`
  }).catch(() => {});

  res.success(response, {
    data: {
      token,
      user: owner.toSafeJSON(),
      tenant,
      redirectUrl: '/merchant-admin/dashboard'
    },
    message: `Impersonation session issued for ${tenant.name}`
  });
});

// ── SaaS Subscription Billing & Invoices ────────────────────────────────────

const nextInvoiceNumber = () => `INV-${new Date().getFullYear()}-${Date.now().toString(36).toUpperCase()}`;

export const getMyStoreBilling = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }
  const [tenant, invoices] = await Promise.all([
    PlatformTenant.findOne({ tenantId }).lean(),
    PlatformInvoice.find({ tenantId }).sort({ createdAt: -1 }).lean()
  ]);
  if (!tenant) throw new AppError('Tenant not found', 404);
  res.success(response, { data: { tenant, invoices } });
});

export const getPublicPlatformConfig = asyncHandler(async (_req, response) => {
  res.success(response, {
    data: {
      stripePublishableKey:
        process.env.STRIPE_PUBLISHABLE_KEY ||
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
        '',
      platformDomain: process.env.PLATFORM_DOMAIN || 'sapienceresto.com',
      stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY)
    }
  });
});

export async function activateTenantSubscription({ tenantId, plan, invoiceNumber, stripeSessionId }) {
  const cleanPlan = String(plan || '').toLowerCase();
  if (!PLAN_MRR[cleanPlan]) {
    throw new AppError('Invalid subscription plan', 400);
  }
  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant) {
    throw new AppError('Tenant not found', 404);
  }

  const amount = PLAN_MRR[cleanPlan];
  tenant.plan = cleanPlan;
  tenant.mrr = amount;
  tenant.subscriptionStatus = 'active';
  tenant.entitlements = PLAN_ENTITLEMENTS[cleanPlan];
  await tenant.save();
  upsertTenantCache(tenant);

  try {
    const Restaurant = getTenantModel(tenantId, 'Restaurant');
    await Restaurant.updateOne(
      { _id: tenant.restaurantId },
      { $set: { plan: cleanPlan, subscriptionStatus: 'active' } }
    );
  } catch (_e) {}

  let invoice = null;
  if (stripeSessionId || invoiceNumber) {
    const orFilter = [];
    if (stripeSessionId) orFilter.push({ stripeSessionId });
    if (invoiceNumber) orFilter.push({ invoiceNumber });
    invoice = await PlatformInvoice.findOneAndUpdate(
      { tenantId, $or: orFilter },
      { $set: { status: 'paid', paidAt: new Date() } },
      { new: true }
    ).lean();
  }

  return { tenant: tenant.toObject(), invoice };
}

export const subscribeMyStorePlan = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }
  const plan = String(req.body.plan || '').toLowerCase();
  if (!PLAN_MRR[plan]) {
    throw new AppError('Invalid subscription plan. Choose starter, growth, or enterprise.', 400);
  }

  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant) throw new AppError('Tenant not found', 404);

  const amount = PLAN_MRR[plan];
  const invoiceNumber = nextInvoiceNumber();

  if (process.env.STRIPE_SECRET_KEY) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const origin = req.headers.origin || 'http://localhost:3000';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      customer_email: tenant.ownerEmail,
      line_items: [{
        price_data: {
          currency: 'usd',
          unit_amount: amount * 100,
          product_data: {
            name: `Sapience RestaurantCloud — ${plan.toUpperCase()} Plan`,
            description: `Monthly SaaS subscription for ${tenant.name}`
          }
        },
        quantity: 1
      }],
      metadata: { tenantId, plan, invoiceNumber },
      success_url: `${origin}/merchant-admin/billing-subscription?subscribed=${plan}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/merchant-admin/billing-subscription?cancelled=1`
    });

    const invoice = await PlatformInvoice.create({
      invoiceNumber,
      tenantId,
      tenantName: tenant.name,
      ownerEmail: tenant.ownerEmail,
      plan,
      amount,
      status: 'open',
      billingMode: 'stripe',
      stripeSessionId: session.id
    });

    return res.success(response, {
      data: { mode: 'stripe', checkoutUrl: session.url, invoice }
    });
  }

  // Sandbox instant activation when STRIPE_SECRET_KEY is not configured
  const invoice = await PlatformInvoice.create({
    invoiceNumber,
    tenantId,
    tenantName: tenant.name,
    ownerEmail: tenant.ownerEmail,
    plan,
    amount,
    status: 'paid',
    billingMode: 'sandbox',
    paidAt: new Date()
  });

  const activated = await activateTenantSubscription({ tenantId, plan, invoiceNumber });

  res.success(response, {
    data: { mode: 'sandbox', tenant: activated.tenant, invoice: activated.invoice || invoice },
    message: `Subscribed to ${plan.toUpperCase()} ($${amount}/mo)`
  });
});

export const confirmMyStoreSubscription = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }
  const sessionId = String(req.body.sessionId || '').trim();
  if (!sessionId.startsWith('cs_')) {
    throw new AppError('Valid Stripe checkout sessionId is required', 400);
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new AppError('Stripe is not configured on this server', 400);
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.metadata?.tenantId && session.metadata.tenantId !== tenantId) {
    throw new AppError('Checkout session does not belong to this store', 403);
  }
  if (session.payment_status !== 'paid') {
    throw new AppError(`Checkout payment status is ${session.payment_status}`, 400);
  }

  const plan = session.metadata?.plan || 'growth';
  const result = await activateTenantSubscription({
    tenantId,
    plan,
    invoiceNumber: session.metadata?.invoiceNumber,
    stripeSessionId: session.id
  });

  res.success(response, {
    data: result,
    message: `Payment verified! ${plan.toUpperCase()} plan activated.`
  });
});

export const getMyStripeConnectStatus = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }
  const tenant = await PlatformTenant.findOne({ tenantId }).lean();
  if (!tenant) throw new AppError('Tenant not found', 404);

  const Restaurant = req.getModel('Restaurant');
  const restaurant = await Restaurant.findById(tenant.restaurantId).lean()
    || await Restaurant.findOne({ tenantId }).lean();

  const stripeAccountId = restaurant?.stripeAccountId || tenant?.stripeAccountId || '';
  const stripeConfigured = Boolean(process.env.STRIPE_SECRET_KEY);
  let chargesEnabled = Boolean(stripeAccountId);
  let payoutsEnabled = Boolean(stripeAccountId);
  let detailsSubmitted = Boolean(stripeAccountId);

  if (stripeAccountId && stripeConfigured) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const acct = await stripe.accounts.retrieve(stripeAccountId);
      chargesEnabled = Boolean(acct.charges_enabled);
      payoutsEnabled = Boolean(acct.payouts_enabled);
      detailsSubmitted = Boolean(acct.details_submitted);
    } catch (_e) {
      // Fall back to ID presence if platform account cannot inspect external connected account
    }
  }

  res.success(response, {
    data: {
      stripeAccountId,
      chargesEnabled,
      payoutsEnabled,
      detailsSubmitted,
      stripeConfigured
    }
  });
});

export const updateMyStripeConnect = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }
  const raw = req.body.stripeAccountId ? String(req.body.stripeAccountId).trim() : '';
  if (raw && !/^acct_[A-Za-z0-9]{8,40}$/.test(raw)) {
    throw new AppError('Invalid Stripe Connected Account ID (must start with acct_)', 400);
  }

  const tenant = await PlatformTenant.findOneAndUpdate(
    { tenantId },
    { $set: { stripeAccountId: raw } },
    { new: true }
  );
  if (!tenant) throw new AppError('Tenant not found', 404);

  const Restaurant = req.getModel('Restaurant');
  await Restaurant.updateOne(
    { _id: tenant.restaurantId },
    { $set: { stripeAccountId: raw || null } }
  );
  upsertTenantCache(tenant);

  res.success(response, {
    data: {
      stripeAccountId: raw,
      chargesEnabled: Boolean(raw),
      payoutsEnabled: Boolean(raw),
      detailsSubmitted: Boolean(raw),
      stripeConfigured: Boolean(process.env.STRIPE_SECRET_KEY)
    },
    message: raw ? `Stripe payout account ${raw} linked` : 'Stripe Connected Account disconnected'
  });
});

export const createMyStripeConnectLink = asyncHandler(async (req, response) => {
  const tenantId = req.tenantId;
  if (!tenantId || tenantId === 'marketplace') {
    throw new AppError('No active restaurant tenant in session', 400);
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new AppError('STRIPE_SECRET_KEY is not set on server. You can still link an existing acct_ ID below.', 400);
  }

  const tenant = await PlatformTenant.findOne({ tenantId });
  if (!tenant) throw new AppError('Tenant not found', 404);

  const Restaurant = req.getModel('Restaurant');
  const restaurant = await Restaurant.findById(tenant.restaurantId) || await Restaurant.findOne({ tenantId });

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const origin = req.headers.origin || 'http://localhost:3000';
  let accountId = restaurant?.stripeAccountId || tenant.stripeAccountId || '';

  try {
    if (!accountId) {
      const account = await stripe.accounts.create({
        type: 'express',
        email: tenant.ownerEmail,
        business_profile: { name: tenant.name },
        capabilities: {
          card_payments: { requested: true },
          transfers: { requested: true }
        },
        metadata: { tenantId: tenant.tenantId }
      });
      accountId = account.id;
      tenant.stripeAccountId = accountId;
      await tenant.save();
      if (restaurant) {
        restaurant.stripeAccountId = accountId;
        await restaurant.save();
      }
      upsertTenantCache(tenant);
    }

    const link = await stripe.accountLinks.create({
      account: accountId,
      refresh_url: `${origin}/merchant-admin/billing-subscription?connect=refresh`,
      return_url: `${origin}/merchant-admin/billing-subscription?connect=complete`,
      type: 'account_onboarding'
    });

    res.success(response, {
      data: { accountId, onboardingUrl: link.url }
    });
  } catch (err) {
    throw new AppError(
      err?.message?.includes('Connect')
        ? 'Enable Stripe Connect in your Stripe Dashboard first, or paste an existing acct_... Connected Account ID.'
        : err?.message || 'Unable to start Stripe Connect onboarding',
      400
    );
  }
});

export const listSuperInvoices = asyncHandler(async (_req, response) => {
  const [invoices, tenants] = await Promise.all([
    PlatformInvoice.find({}).sort({ createdAt: -1 }).limit(200).lean(),
    PlatformTenant.find({}).select('tenantId name plan mrr subscriptionStatus').lean()
  ]);

  const planBreakdown = { starter: 0, growth: 0, enterprise: 0 };
  for (const t of tenants) {
    if (planBreakdown[t.plan] !== undefined) planBreakdown[t.plan] += 1;
  }

  res.success(response, {
    data: { invoices, planBreakdown, tenants }
  });
});

export const generateSuperInvoice = asyncHandler(async (req, response) => {
  const tenantId = normalizeTenantId(req.body.tenantId || '');
  const tenant = await PlatformTenant.findOne({ tenantId }).lean();
  if (!tenant) throw new AppError('Tenant not found', 404);

  const plan = req.body.plan && PLAN_MRR[req.body.plan] ? req.body.plan : tenant.plan;
  const amount = Number(req.body.amount ?? PLAN_MRR[plan] ?? tenant.mrr ?? 79);
  const status = req.body.status || 'paid';

  const invoice = await PlatformInvoice.create({
    invoiceNumber: nextInvoiceNumber(),
    tenantId: tenant.tenantId,
    tenantName: tenant.name,
    ownerEmail: tenant.ownerEmail,
    plan,
    amount,
    status,
    billingMode: 'manual',
    paidAt: status === 'paid' ? new Date() : null
  });

  res.created(response, { data: invoice, message: `Invoice ${invoice.invoiceNumber} generated` });
});

export const getPublicDirectory = asyncHandler(async (_req, response) => {
  const tenants = await PlatformTenant.find({
    subscriptionStatus: { $in: ['active', 'trial'] }
  })
    .sort({ createdAt: -1 })
    .limit(24)
    .select('tenantId name cuisine tagline subdomain customDomain plan themeConfig.themeId themeConfig.primaryColor')
    .lean();

  res.success(response, { data: tenants });
});

export const getSuperAuditLogs = asyncHandler(async (_req, response) => {
  const [controlLogs, tenants] = await Promise.all([
    AuditLog.find({}).sort({ timestamp: -1 }).limit(40).lean(),
    PlatformTenant.find({}).sort({ createdAt: -1 }).limit(20).select('tenantId name').lean()
  ]);

  const tagged = controlLogs.map((l) => ({
    ...l,
    tenantId: 'marketplace',
    tenantName: 'Control Plane'
  }));

  await Promise.all(
    tenants.map(async (t) => {
      try {
        const TenantAudit = getTenantModel(t.tenantId, 'AuditLog');
        const rows = await TenantAudit.find({}).sort({ timestamp: -1 }).limit(15).lean();
        for (const r of rows) {
          tagged.push({
            ...r,
            tenantId: t.tenantId,
            tenantName: t.name
          });
        }
      } catch (_e) {}
    })
  );

  tagged.sort((a, b) => new Date(b.timestamp || b.createdAt || 0) - new Date(a.timestamp || a.createdAt || 0));
  const sliced = tagged.slice(0, 100);

  const stats = {
    total: sliced.length,
    criticalOrWarning: sliced.filter((l) => ['critical', 'warning'].includes(l.severity)).length,
    impersonations: sliced.filter((l) => l.event === 'SUPER_ADMIN_IMPERSONATE').length,
    tenantsCovered: new Set(sliced.map((l) => l.tenantId)).size
  };

  res.success(response, { data: sliced, stats });
});

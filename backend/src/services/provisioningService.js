import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import PlatformTenant from '../models/PlatformTenant.js';
import '../models/User.js';
import '../models/Restaurant.js';
import '../models/Category.js';
import '../models/MenuItem.js';
import '../models/Order.js';
import '../models/Coupon.js';
import '../models/Cms.js';
import '../models/Reservation.js';
import '../models/CateringInquiry.js';
import '../models/Employee.js';
import '../models/Inventory.js';
import '../models/Customer.js';
import '../models/LoyaltyTransaction.js';
import '../models/Referral.js';
import '../models/AuditLog.js';
import '../models/Table.js';
import '../models/KDSStation.js';
import '../models/KDSSettings.js';
import '../models/Payment.js';
import '../models/Notification.js';
import '../models/Supplier.js';
import '../models/ContactMessage.js';
import '../models/Campaign.js';
import { AppError } from '../middleware/errorHandler.js';
import {
  getDbPrefix,
  getTenantModel,
  normalizeTenantId,
  registerTenantId,
  upsertTenantCache
} from '../utils/tenant.js';

const RESERVED_SLUGS = new Set([
  'www', 'app', 'admin', 'api', 'marketplace', 'control_plane',
  'super-admin', 'merchant-admin', 'support-partner', 'launch',
  'storefront', 'onboarding', 'marketing', 'pos', 'kds', 'site'
]);

export const PLAN_MRR = {
  starter: 39,
  growth: 79,
  enterprise: 199
};

export const PLAN_ENTITLEMENTS = {
  starter: {
    onlineOrdering: true,
    reservations: false,
    catering: false,
    pos: false,
    kds: false,
    loyalty: false,
    customDomain: false,
    mobileApp: false
  },
  growth: {
    onlineOrdering: true,
    reservations: true,
    catering: true,
    pos: true,
    kds: true,
    loyalty: true,
    customDomain: true,
    mobileApp: false
  },
  enterprise: {
    onlineOrdering: true,
    reservations: true,
    catering: true,
    pos: true,
    kds: true,
    loyalty: true,
    customDomain: true,
    mobileApp: true
  }
};

const DEFAULT_STARTER_MENU = [
  { name: 'Signature House Platter', description: 'Chef-curated house specialty prepared fresh to order.', price: 16.95, category: 'Signature Dishes', isVeg: false, isSpicy: true, isBestseller: true, imgKey: 'd1' },
  { name: 'Crispy Garden Starters', description: 'Seasonal vegetables with house herb dipping sauce.', price: 9.50, category: 'Starters', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd4' },
  { name: 'Artisan Hearth Bowl', description: 'Slow-simmered comforting bowl with fragrant herbs and warm bread.', price: 15.25, category: 'Mains', isVeg: true, isSpicy: true, isBestseller: true, imgKey: 'd2' },
  { name: 'Wood-Fired Flatbread', description: 'Hand-stretched flatbread brushed with roasted garlic butter.', price: 6.95, category: 'Sides & Breads', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd3' },
  { name: 'House Spiced Cooler', description: 'Refreshing craft house beverage over crushed ice.', price: 5.50, category: 'Drinks', isVeg: true, isSpicy: false, isBestseller: false, imgKey: 'd6' },
  { name: 'Warm Saffron Tart', description: 'Delicate dessert finished with toasted pistachio and cream.', price: 8.25, category: 'Desserts', isVeg: true, isSpicy: false, isBestseller: true, imgKey: 'd7' }
];

export const sanitizeSlug = (raw = '') => String(raw)
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9-]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 48);

export const checkSubdomainAvailability = async (rawSubdomain) => {
  const normalized = sanitizeSlug(rawSubdomain);
  if (!normalized || normalized.length < 3) {
    return { available: false, normalized, reason: 'Subdomain must be at least 3 characters (letters, numbers, hyphens).' };
  }
  if (RESERVED_SLUGS.has(normalized)) {
    return { available: false, normalized, reason: 'This subdomain is reserved by the platform.' };
  }
  const existing = await PlatformTenant.findOne({
    $or: [{ tenantId: normalized }, { subdomain: normalized }]
  }).select('_id').lean();
  if (existing) {
    return { available: false, normalized, reason: 'This subdomain is already taken.' };
  }
  return { available: true, normalized, reason: null };
};

export const signTenantJwt = (user, tenantId) => {
  const secret = process.env.JWT_SECRET || 'DEV_MARKETPLACE_JWT_SECRET';
  return jwt.sign(
    { id: user._id, role: user.role, tenantId, tokenVersion: user.tokenVersion || 0 },
    secret,
    { expiresIn: '90d' }
  );
};

export const provisionTenant = async (input) => {
  const {
    name,
    subdomain: providedSubdomain,
    tenantId: providedTenantId,
    cuisine = 'Contemporary Dining',
    tagline = '',
    headline = '',
    sub = '',
    address = '',
    phone = '',
    hours = '11:00 AM – 10:30 PM',
    ownerName,
    ownerEmail,
    ownerPassword,
    plan = 'growth',
    subscriptionStatus = 'trial',
    customDomain = null,
    themeConfig = {},
    seedStarterMenu = true,
    starterMenu = null
  } = input;

  if (!name || !ownerEmail || !ownerPassword) {
    throw new AppError('Restaurant name, owner email, and owner password are required', 400);
  }

  const trimmedName = String(name).trim();
  if (trimmedName.length < 2 || trimmedName.length > 100) {
    throw new AppError('Restaurant name must be between 2 and 100 characters', 400);
  }

  const cleanEmail = String(ownerEmail).toLowerCase().trim();
  if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
    throw new AppError('Please provide a valid owner email address', 400);
  }

  const pwd = String(ownerPassword);
  if (
    pwd.length < 8 ||
    !/[A-Z]/.test(pwd) ||
    !/[a-z]/.test(pwd) ||
    !/\d/.test(pwd) ||
    !/[^A-Za-z0-9]/.test(pwd)
  ) {
    throw new AppError(
      'Password must be at least 8 characters and include uppercase, lowercase, number, and special character',
      400
    );
  }

  const cleanPhone = String(phone || '').trim();
  if (cleanPhone) {
    const digits = cleanPhone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      throw new AppError('Phone number must contain between 10 and 15 digits', 400);
    }
  }

  const cleanAddress = String(address || '').trim() || 'Address pending';
  const cleanCuisine = String(cuisine || 'Contemporary Dining').trim() || 'Contemporary Dining';

  const normalizedSlug = sanitizeSlug(providedTenantId || providedSubdomain || trimmedName);
  const check = await checkSubdomainAvailability(normalizedSlug);
  if (!check.available) {
    throw new AppError(check.reason || 'Subdomain is not available', 409);
  }

  const tenantId = normalizeTenantId(normalizedSlug);
  const dbName = `${getDbPrefix()}${tenantId.replace(/[^a-zA-Z0-9_]/g, '_')}`;
  const cleanPlan = PLAN_MRR[plan] ? plan : 'growth';
  const verificationToken = `sapience-verify=${crypto.randomBytes(12).toString('hex')}`;
  const cleanDomain = customDomain ? String(customDomain).toLowerCase().trim() : null;
  if (cleanDomain) {
    const domainRe = /^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/;
    if (!domainRe.test(cleanDomain) || cleanDomain === 'localhost' || cleanDomain.endsWith('.sapienceresto.com')) {
      throw new AppError('Please enter a valid custom domain hostname (e.g. orders.yourrestaurant.com)', 400);
    }
  }

  // 1. Create Control Plane Tenant record
  const tenantDoc = await PlatformTenant.create({
    tenantId,
    name: trimmedName,
    cuisine: cleanCuisine,
    tagline: tagline || `Welcome to ${trimmedName}`,
    headline: headline || `Fresh ${cleanCuisine} crafted daily.`,
    sub: sub || `Order direct from ${trimmedName} for fast delivery, pickup, or table reservations.`,
    subdomain: tenantId,
    ...(cleanDomain ? { customDomain: cleanDomain } : {}),
    domainStatus: {
      verified: false,
      sslStatus: cleanDomain ? 'pending_dns' : 'none',
      verificationToken
    },
    dbName,
    ownerName: (ownerName || `${trimmedName} Owner`).trim(),
    ownerEmail: cleanEmail,
    ownerPhone: cleanPhone,
    plan: cleanPlan,
    mrr: PLAN_MRR[cleanPlan],
    subscriptionStatus,
    themeConfig: {
      themeId: themeConfig.themeId || 'masala',
      primaryColor: themeConfig.primaryColor || '',
      accentColor: themeConfig.accentColor || '',
      bgColor: themeConfig.bgColor || '',
      darkColor: themeConfig.darkColor || '',
      headingFont: themeConfig.headingFont || '',
      bodyFont: themeConfig.bodyFont || '',
      cornerRadius: Number(themeConfig.cornerRadius ?? 18),
      heroLayout: themeConfig.heroLayout || '',
      cardStyle: themeConfig.cardStyle || '',
      announcementEnabled: themeConfig.announcementEnabled !== undefined ? Boolean(themeConfig.announcementEnabled) : true,
      announcementText: themeConfig.announcementText || `Flat 15% off your first online order`,
      promoCode: themeConfig.promoCode || 'WELCOME15',
      logoUrl: themeConfig.logoUrl || '',
      heroBannerUrl: themeConfig.heroBannerUrl || '',
      applyToMobileApp: themeConfig.applyToMobileApp !== undefined ? Boolean(themeConfig.applyToMobileApp) : true
    },
    contact: {
      address: cleanAddress,
      phone: cleanPhone,
      email: cleanEmail,
      hours,
      whatsapp: cleanPhone
    },
    entitlements: PLAN_ENTITLEMENTS[cleanPlan]
  });

  // Register tenant in runtime whitelist & cache immediately
  registerTenantId(tenantId);
  upsertTenantCache(tenantDoc);

  try {
    // 2. Initialize isolated tenant DB models
    const TenantUser = getTenantModel(tenantId, 'User');
    const TenantRestaurant = getTenantModel(tenantId, 'Restaurant');
    const TenantCategory = getTenantModel(tenantId, 'Category');
    const TenantMenuItem = getTenantModel(tenantId, 'MenuItem');
    const TenantCoupon = getTenantModel(tenantId, 'Coupon');
    const TenantTable = getTenantModel(tenantId, 'Table');
    const TenantKDSStation = getTenantModel(tenantId, 'KDSStation');
    const TenantEmployee = getTenantModel(tenantId, 'Employee');

    // 3. Create Merchant Owner user inside isolated tenant DB
    const owner = new TenantUser({
      name: tenantDoc.ownerName,
      email: tenantDoc.ownerEmail,
      phone: cleanPhone,
      role: 'merchant',
      isEmailVerified: true,
      isVerified: true,
      isActive: true,
      hasAcceptedTerms: true,
      termsAcceptedAt: new Date()
    });
    owner.setPassword(ownerPassword);
    await owner.save();

    // 4. Create Restaurant inside isolated tenant DB
    const restaurant = await TenantRestaurant.create({
      name: tenantDoc.name,
      slug: tenantId,
      tenantId,
      description: tenantDoc.sub,
      cuisine: tenantDoc.cuisine,
      address: cleanAddress,
      phone: cleanPhone,
      email: tenantDoc.ownerEmail,
      location: { type: 'Point', coordinates: [-73.9857, 40.7484] },
      status: 'approved',
      onboardingStatus: 'approved',
      ownerId: owner._id,
      isActive: true,
      acceptsOnlineOrders: true,
      acceptsPickup: true,
      acceptsDineIn: true,
      operatingHours: {
        monday: { open: '00:00', close: '23:59', isClosed: false },
        tuesday: { open: '00:00', close: '23:59', isClosed: false },
        wednesday: { open: '00:00', close: '23:59', isClosed: false },
        thursday: { open: '00:00', close: '23:59', isClosed: false },
        friday: { open: '00:00', close: '23:59', isClosed: false },
        saturday: { open: '00:00', close: '23:59', isClosed: false },
        sunday: { open: '00:00', close: '23:59', isClosed: false }
      },
      plan: cleanPlan,
      subscriptionStatus: subscriptionStatus === 'trial' ? 'trial' : 'active',
      subdomain: tenantId,
      customDomain: cleanDomain,
      themeConfig: {
        templateId: tenantDoc.themeConfig.themeId,
        primaryColor: tenantDoc.themeConfig.primaryColor || '#7A1420',
        secondaryColor: tenantDoc.themeConfig.darkColor || '#1B0D0A',
        accentColor: tenantDoc.themeConfig.accentColor || '#F2B33D',
        fontFamily: tenantDoc.themeConfig.bodyFont || 'Inter',
        heroTitle: tenantDoc.headline,
        heroSubtitle: tenantDoc.sub,
        logoUrl: tenantDoc.themeConfig.logoUrl || '',
        bannerUrl: tenantDoc.themeConfig.heroBannerUrl || ''
      }
    });

    owner.restaurantId = restaurant._id;
    await owner.save();

    // 5. Seed starter menu categories & items if requested
    let createdCategories = [];
    let createdItems = [];
    if (seedStarterMenu) {
      const sourceItems = Array.isArray(starterMenu) && starterMenu.length > 0 ? starterMenu : DEFAULT_STARTER_MENU;
      const categoryMap = new Map();
      let catSort = 0;

      for (const raw of sourceItems) {
        const catName = String(raw.category || 'Specials').trim();
        if (!categoryMap.has(catName)) {
          const catDoc = await TenantCategory.create({
            name: catName,
            description: `${catName} freshly prepared at ${tenantDoc.name}`,
            image: raw.imgKey || 'd1',
            restaurantId: restaurant._id,
            sortOrder: catSort++,
            isActive: true
          });
          categoryMap.set(catName, catDoc);
          createdCategories.push(catDoc);
        }
      }

      let itemSort = 0;
      for (const raw of sourceItems) {
        const catDoc = categoryMap.get(String(raw.category || 'Specials').trim());
        const basePrice = Number(raw.price || 12.99);
        const itemDoc = await TenantMenuItem.create({
          name: raw.name,
          description: raw.description || '',
          price: basePrice,
          image: raw.image || raw.imgKey || 'd1',
          restaurantId: restaurant._id,
          categoryId: catDoc._id,
          sizeVariations: Array.isArray(raw.sizeVariations) ? raw.sizeVariations : [
            { name: 'Regular', price: basePrice },
            { name: 'Large', price: Number((basePrice + 4).toFixed(2)) }
          ],
          addOns: Array.isArray(raw.addOns) ? raw.addOns : [
            { name: 'Extra Sauce', price: 1.5 },
            { name: 'Chef Special Topping', price: 2.5 }
          ],
          isVeg: Boolean(raw.isVeg),
          isSpicy: Boolean(raw.isSpicy),
          isBestseller: Boolean(raw.isBestseller),
          isAvailable: true,
          sortOrder: itemSort++
        });
        createdItems.push(itemDoc);
      }
    }

    // 6. Seed welcome promo coupon
    await TenantCoupon.create({
      code: (tenantDoc.themeConfig.promoCode || 'WELCOME15').toUpperCase(),
      name: 'Welcome First Order Discount',
      description: `Save 15% on your first online order at ${tenantDoc.name}`,
      type: 'percentage',
      value: 15,
      maxDiscount: 25,
      minCartValue: 20,
      specificRestaurant: restaurant._id,
      isActive: true
    }).catch(() => {});

    // 6b. Seed starter tables & KDS stations for POS and Kitchen Display
    await TenantTable.insertMany([
      { restaurantId: restaurant._id, tableNumber: 'T1', capacity: 2, floor: 'Main', positionX: 10, positionY: 10, shape: 'square' },
      { restaurantId: restaurant._id, tableNumber: 'T2', capacity: 2, floor: 'Main', positionX: 120, positionY: 10, shape: 'round' },
      { restaurantId: restaurant._id, tableNumber: 'T3', capacity: 4, floor: 'Main', positionX: 230, positionY: 10, shape: 'square' },
      { restaurantId: restaurant._id, tableNumber: 'T4', capacity: 4, floor: 'Main', positionX: 10, positionY: 120, shape: 'rectangle' },
      { restaurantId: restaurant._id, tableNumber: 'T5', capacity: 6, floor: 'Patio', positionX: 140, positionY: 120, shape: 'rectangle' },
      { restaurantId: restaurant._id, tableNumber: 'T6', capacity: 8, floor: 'Private Dining', positionX: 280, positionY: 120, shape: 'round' }
    ]).catch(() => {});

    await TenantKDSStation.insertMany([
      { restaurantId: restaurant._id, stationName: 'Hot Kitchen', stationCode: 'KDS-HOT-01', location: 'Main Kitchen', stationType: 'Preparation', status: 'Online' },
      { restaurantId: restaurant._id, stationName: 'Grill & Fry', stationCode: 'KDS-GRL-02', location: 'Grill Line', stationType: 'Preparation', status: 'Online' },
      { restaurantId: restaurant._id, stationName: 'Expo Counter', stationCode: 'KDS-EXP-03', location: 'Pass / Packaging', stationType: 'Expediter', status: 'Online' }
    ]).catch(() => {});

    // 6c. Seed default Manager employee (PIN 1234) so POS works immediately out of the box
    try {
      const empCount = await TenantEmployee.countDocuments({ restaurantId: restaurant._id });
      if (empCount === 0) {
        const nameParts = String(tenantDoc.ownerName || 'Store Manager').trim().split(/\s+/);
        await TenantEmployee.create({
          userId: owner?._id || null,
          restaurantId: restaurant._id,
          firstName: nameParts[0] || 'Store',
          lastName: nameParts.slice(1).join(' ') || 'Manager',
          email: tenantDoc.ownerEmail,
          phone: cleanPhone || '+1 (555) 010-0000',
          role: 'manager',
          pin: '1234',
          isActive: true,
          permissions: {
            canManageMenu: true,
            canManageOrders: true,
            canManageEmployees: true,
            canManageInventory: true,
            canViewAnalytics: true,
            canProcessPayments: true
          }
        });
      }
    } catch (_e) {}

    // 7. Link Control Plane record back to tenant IDs
    tenantDoc.ownerUserId = owner._id;
    tenantDoc.restaurantId = restaurant._id;
    await tenantDoc.save();
    upsertTenantCache(tenantDoc);

    const token = signTenantJwt(owner, tenantId);

    return {
      tenant: tenantDoc.toObject(),
      restaurant: restaurant.toObject(),
      owner: owner.toSafeJSON(),
      categoriesCount: createdCategories.length,
      itemsCount: createdItems.length,
      token
    };
  } catch (err) {
    // Roll back Control Plane tenant on failure so failed onboarding never leaves dangling slugs
    await PlatformTenant.deleteOne({ _id: tenantDoc._id }).catch(() => {});
    throw err;
  }
};

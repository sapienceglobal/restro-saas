import Customer from '../models/Customer.js';
import Restaurant from '../models/Restaurant.js';
import Notification from '../models/Notification.js';
import Order from '../models/Order.js';
import LoyaltyTransaction from '../models/LoyaltyTransaction.js';
import User from '../models/User.js';
import Coupon from '../models/Coupon.js';
import AuditLog from '../models/AuditLog.js';
import asyncHandler from '../utils/asyncHandler.js';
import { AppError } from '../middleware/errorHandler.js';
import * as res from '../utils/responseFormatter.js';
import { createNotification } from './notificationController.js';
import { getOrCompute, invalidateRestaurant } from '../utils/responseCache.js';
import mongoose from 'mongoose';

const CRM_CACHE_TTL_MS = Number(process.env.CRM_CACHE_TTL_MS || 30000);

const VALID_PLATFORM_ENUM = new Set(['web', 'app', 'pos', 'admin']);

const normalizePlatformValue = (val) => {
  if (!val) return null;
  const s = String(val).trim().toLowerCase();
  if (['customer_app', 'app', 'mobile', 'ios', 'android'].includes(s)) return 'app';
  if (['web', 'mobile_web', 'merchant_web'].includes(s)) return 'web';
  if (['pos', 'merchant_app'].includes(s)) return 'pos';
  if (s === 'admin') return 'admin';
  return null;
};

const inferDeviceOsFromStrings = (values = []) => {
  for (const raw of values) {
    if (!raw) continue;
    const s = String(raw).toLowerCase();
    if (s.includes('android')) return 'android';
    if (s.includes('ios') || s.includes('iphone') || s.includes('ipad')) return 'ios';
  }
  for (const raw of values) {
    if (!raw) continue;
    if (String(raw).toLowerCase() === 'web') return 'web';
  }
  return 'unknown';
};

const resolveAcquisition = ({ user = null, manualCustomer = null, orderStat = null, orders = null }) => {
  const firstOrderDate = orderStat?.firstOrderDate ||
    (Array.isArray(orders) && orders.length > 0 ? orders[orders.length - 1]?.createdAt : null);

  let registeredAt = user?.createdAt || manualCustomer?.createdAt || firstOrderDate || null;
  if (!registeredAt && user?._id && mongoose.Types.ObjectId.isValid(user._id)) {
    registeredAt = new mongoose.Types.ObjectId(user._id).getTimestamp();
  }
  if (!registeredAt) {
    registeredAt = new Date();
  }

  const socialProviders = [];
  if (user?.socialLogin?.googleId) socialProviders.push('google');
  if (user?.socialLogin?.appleId) socialProviders.push('apple');
  if (user?.socialLogin?.facebookId) socialProviders.push('facebook');

  let registrationSource = user?.registrationSource && user.registrationSource !== 'unknown'
    ? user.registrationSource
    : null;

  if (!registrationSource) {
    if (socialProviders.length > 0) {
      registrationSource = socialProviders[0];
    } else if (user) {
      const withinGuestWindow = Boolean(
        firstOrderDate &&
        Math.abs(new Date(firstOrderDate).getTime() - new Date(registeredAt).getTime()) <= 120000
      );
      const isLegacyGuest =
        user.referralOnboarding === 'none' &&
        (Boolean(user.resetPasswordToken) || withinGuestWindow);
      registrationSource = isLegacyGuest ? 'guest_checkout' : 'manual';
    } else if (manualCustomer) {
      registrationSource = 'admin';
    } else {
      registrationSource = 'guest_checkout';
    }
  }

  const rawSources = [
    ...(Array.isArray(user?.loginPlatforms) ? user.loginPlatforms : []),
    ...(Array.isArray(orderStat?.orderSources) ? orderStat.orderSources : []),
    ...(Array.isArray(orders) ? orders.map((o) => o?.orderSource) : []),
    user?.registrationPlatform
  ];

  const mergedPlatforms = [];
  rawSources.forEach((src) => {
    const norm = normalizePlatformValue(src);
    if (norm && VALID_PLATFORM_ENUM.has(norm) && !mergedPlatforms.includes(norm)) {
      mergedPlatforms.push(norm);
    }
  });

  const earliestOrderSource = orderStat?.firstOrderSource ||
    (Array.isArray(orders) && orders.length > 0 ? orders[orders.length - 1]?.orderSource : null);

  let registrationPlatform = normalizePlatformValue(user?.registrationPlatform);
  if (!registrationPlatform) {
    registrationPlatform = normalizePlatformValue(earliestOrderSource);
  }
  if (!registrationPlatform && mergedPlatforms.length > 0) {
    registrationPlatform = mergedPlatforms[0];
  }
  if (!registrationPlatform && manualCustomer && !user) {
    registrationPlatform = 'admin';
  }
  if (!registrationPlatform) {
    registrationPlatform = 'unknown';
  }

  let registrationDeviceOs = user?.registrationDeviceOs && user.registrationDeviceOs !== 'unknown'
    ? user.registrationDeviceOs
    : null;

  if (!registrationDeviceOs) {
    const customerOnlyOrders = Array.isArray(orders)
      ? orders.filter((o) => !isMerchantTelemetryContext(o?.deviceContext, o?.orderSource, o?.isRemake))
      : [];
    const osHints = [
      ...(Array.isArray(orderStat?.orderDeviceOses) ? orderStat.orderDeviceOses : []),
      ...(Array.isArray(orderStat?.orderSources) ? orderStat.orderSources : []),
      ...customerOnlyOrders.flatMap((o) => [o?.deviceContext?.os, o?.orderSource])
    ];
    registrationDeviceOs = inferDeviceOsFromStrings(osHints);
  }
  if (registrationDeviceOs === 'unknown' && registrationPlatform === 'web') {
    registrationDeviceOs = 'web';
  }

  return {
    registeredAt,
    registrationSource,
    registrationPlatform,
    registrationDeviceOs,
    socialProviders,
    loginPlatforms: mergedPlatforms
  };
};

const toLocalYmd = (value) => {
  if (!value) return null;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const TELEMETRY_KEYS = [
  'ip',
  'platform',
  'deviceType',
  'os',
  'browser',
  'city',
  'region',
  'country',
  'locationDisplay',
  'networkCarrier',
  'networkType',
  'userAgent'
];

const MERCHANT_TELEMETRY_PLATFORMS = new Set([
  'merchant_app',
  'merchant_web',
  'pos',
  'in_store',
  'admin'
]);

const isMerchantTelemetryContext = (rawDevice, orderSource = null, isRemake = false) => {
  if (isRemake === true) return true;
  if (orderSource && MERCHANT_TELEMETRY_PLATFORMS.has(String(orderSource).trim().toLowerCase())) {
    return true;
  }
  if (!rawDevice || typeof rawDevice !== 'object') return false;
  const plat = String(rawDevice.platform || '').trim().toLowerCase();
  if (plat && MERCHANT_TELEMETRY_PLATFORMS.has(plat)) return true;
  const browser = String(rawDevice.browser || '').trim().toLowerCase();
  if (browser.includes('merchant')) return true;
  return false;
};

const normalizeTelemetryDevice = (rawDevice, fallbackAddress = null) => {
  if (!rawDevice || typeof rawDevice !== 'object') return null;
  if (isMerchantTelemetryContext(rawDevice)) return null;

  const browserRaw = rawDevice.browser ? String(rawDevice.browser).trim() : null;
  const platformRaw = rawDevice.platform ? String(rawDevice.platform).trim() : null;
  const browser =
    platformRaw === 'customer_app' && browserRaw === 'Merchant Mobile App'
      ? 'Customer Mobile App'
      : browserRaw || null;

  const geoFallback =
    rawDevice.city || rawDevice.country
      ? [rawDevice.city, rawDevice.region, rawDevice.country].filter(Boolean).join(', ')
      : null;

  const locationDisplay =
    (rawDevice.locationDisplay && String(rawDevice.locationDisplay).trim()) ||
    (rawDevice.location && String(rawDevice.location).trim()) ||
    geoFallback ||
    (fallbackAddress && String(fallbackAddress).trim()) ||
    null;

  const normalized = {
    ip: rawDevice.ip ? String(rawDevice.ip).trim() : null,
    platform: platformRaw,
    deviceType: rawDevice.deviceType ? String(rawDevice.deviceType).trim() : null,
    os: rawDevice.os ? String(rawDevice.os).trim() : null,
    browser,
    city: rawDevice.city ? String(rawDevice.city).trim() : null,
    region: rawDevice.region ? String(rawDevice.region).trim() : null,
    country: rawDevice.country ? String(rawDevice.country).trim() : null,
    locationDisplay,
    networkCarrier: rawDevice.networkCarrier ? String(rawDevice.networkCarrier).trim() : null,
    networkType: rawDevice.networkType ? String(rawDevice.networkType).trim() : null,
    userAgent: rawDevice.userAgent ? String(rawDevice.userAgent).trim() : null
  };

  const hasAny = TELEMETRY_KEYS.some((k) => Boolean(normalized[k]));
  return hasAny ? normalized : null;
};

const mergeTelemetrySnapshots = (snapshots = []) => {
  const merged = {};
  let hasAny = false;
  for (const key of TELEMETRY_KEYS) {
    merged[key] = null;
    for (const snap of snapshots) {
      if (snap && snap[key]) {
        merged[key] = snap[key];
        hasAny = true;
        break;
      }
    }
  }
  return hasAny ? merged : null;
};

const ensureCanManageRestaurant = (user, restaurantId) => {
  if (user.role === 'admin') return true;
  if (user.restaurantId?.toString() !== restaurantId?.toString()) {
    throw new AppError('Not authorized for this restaurant', 403);
  }
};

const computeRestaurantCustomers = async (req, actualRestaurantId) => {
  const OrderModel = req.getModel?.('Order') || Order;
  const CustomerModel = req.getModel?.('Customer') || Customer;
  const UserModel = req.getModel?.('User') || User;

  // 1. Fetch Order stats, Manual customers, registered customers, and latest customer Audit telemetry in PARALLEL
  const [orderStats, manualCustomers, users, auditTelemetries] = await Promise.all([
    OrderModel.aggregate([
      { $match: { restaurantId: new mongoose.Types.ObjectId(actualRestaurantId) } },
      { $sort: { createdAt: 1 } },
      {
        $group: {
          _id: {
            email: { $toLower: { $ifNull: ["$customerEmail", ""] } },
            phone: { $ifNull: ["$customerPhone", ""] }
          },
          name: { $last: "$customerName" },
          userId: { $last: "$userId" },
          totalOrders: { $sum: 1 },
          totalSpent: { $sum: '$total' },
          lastOrderDate: { $max: '$createdAt' },
          firstOrderDate: { $min: '$createdAt' },
          firstOrderSource: { $first: '$orderSource' },
          orderSources: { $addToSet: '$orderSource' },
          orderDeviceOses: {
            $addToSet: {
              $cond: [
                {
                  $and: [
                    { $ne: ['$isRemake', true] },
                    {
                      $not: [
                        {
                          $in: [
                            { $toLower: { $ifNull: ['$orderSource', ''] } },
                            ['merchant_app', 'merchant_web', 'pos', 'in_store', 'admin']
                          ]
                        }
                      ]
                    },
                    {
                      $not: [
                        {
                          $in: [
                            { $toLower: { $ifNull: ['$deviceContext.platform', ''] } },
                            ['merchant_app', 'merchant_web', 'pos', 'in_store', 'admin']
                          ]
                        }
                      ]
                    }
                  ]
                },
                '$deviceContext.os',
                null
              ]
            }
          },
          customerDeviceContexts: {
            $push: {
              $cond: [
                {
                  $and: [
                    { $ne: ['$isRemake', true] },
                    {
                      $not: [
                        {
                          $in: [
                            { $toLower: { $ifNull: ['$orderSource', ''] } },
                            ['merchant_app', 'merchant_web', 'pos', 'in_store', 'admin']
                          ]
                        }
                      ]
                    },
                    {
                      $not: [
                        {
                          $in: [
                            { $toLower: { $ifNull: ['$deviceContext.platform', ''] } },
                            ['merchant_app', 'merchant_web', 'pos', 'in_store', 'admin']
                          ]
                        }
                      ]
                    }
                  ]
                },
                '$deviceContext',
                null
              ]
            }
          }
        }
      },
      { $sort: { lastOrderDate: -1 } }
    ]),
    CustomerModel.find({ restaurantId: actualRestaurantId, isDeleted: { $ne: true } }).lean(),
    UserModel.find({ role: 'customer' })
      .select('name email phone isActive isEmailVerified lastLogin loginPlatforms registrationPlatform registrationDeviceOs registrationSource socialLogin referralOnboarding referralCode referredBy loyaltyPoints savedAddresses fcmTokens resetPasswordToken createdAt updatedAt')
      .lean(),
    AuditLog.aggregate([
      {
        $match: {
          actorType: 'customer',
          $or: [
            { restaurantId: new mongoose.Types.ObjectId(actualRestaurantId) },
            { restaurantId: null }
          ]
        }
      },
      { $sort: { timestamp: -1 } },
      {
        $group: {
          _id: {
            email: { $toLower: { $ifNull: ['$actor.email', ''] } },
            userId: '$userId'
          },
          device: { $first: '$device' },
          timestamp: { $first: '$timestamp' }
        }
      }
    ]).catch(() => [])
  ]);

  // Index latest audit telemetry by userId & email for O(1) lookup
  const auditDeviceByEmail = new Map();
  const auditDeviceByUserId = new Map();
  (auditTelemetries || []).forEach((entry) => {
    const dev = normalizeTelemetryDevice(entry?.device);
    if (!dev) return;
    const uid = entry?._id?.userId ? entry._id.userId.toString() : null;
    const em = entry?._id?.email ? String(entry._id.email).toLowerCase().trim() : null;
    if (uid && !auditDeviceByUserId.has(uid)) auditDeviceByUserId.set(uid, dev);
    if (em && !auditDeviceByEmail.has(em)) auditDeviceByEmail.set(em, dev);
  });

  // Index users by email & by _id for O(1) lookups (avoids O(N*M) search in loop)
  const usersByEmail = new Map();
  const usersById = new Map();
  users.forEach(u => {
    if (u.email) usersByEmail.set(u.email.toLowerCase(), u);
    if (u._id) usersById.set(u._id.toString(), u);
  });

  const uniqueCustomersMap = new Map();
  const contextByIdentifier = new Map();

  const addCustomerToMap = (identifier, data) => {
    if (!identifier) return;
    if (uniqueCustomersMap.has(identifier)) {
      const existing = uniqueCustomersMap.get(identifier);
      uniqueCustomersMap.set(identifier, { ...existing, ...data });
    } else {
      uniqueCustomersMap.set(identifier, data);
    }
  };

  // Add Manual Customers first
  manualCustomers.forEach(c => {
    const identifier = (c.email || c.phone || c._id.toString()).toLowerCase();
    const matchedUser =
      (c.email && usersByEmail.get(c.email.toLowerCase())) ||
      (c._id && usersById.get(c._id.toString())) ||
      null;
    contextByIdentifier.set(identifier, { manualCustomer: c, user: matchedUser, orderStat: null });
    addCustomerToMap(identifier, {
      ...c,
      _id: c._id.toString(),
      source: 'manual',
      group: (c.group && c.group !== 'App User') ? c.group : 'General',
    });
  });

  // Merge Order Stats
  orderStats.forEach(stat => {
    const email = stat._id.email;
    const phone = stat._id.phone;
    const identifier = email || phone || (stat.userId ? stat.userId.toString() : (stat.name ? `guest-${stat.name.toLowerCase().trim()}` : null));
    if (!identifier) return;

    let user = null;
    if (email && usersByEmail.has(email)) {
      user = usersByEmail.get(email);
    } else if (stat.userId && usersById.has(stat.userId.toString())) {
      user = usersById.get(stat.userId.toString());
    }

    const existing = uniqueCustomersMap.get(identifier) || {};
    const prevCtx = contextByIdentifier.get(identifier) || {};
    contextByIdentifier.set(identifier, {
      manualCustomer: prevCtx.manualCustomer || null,
      user: user || prevCtx.user || null,
      orderStat: stat
    });

    addCustomerToMap(identifier, {
      _id: existing._id || (user ? user._id.toString() : identifier),
      customerId: existing.customerId || (user ? `#CUST-${user._id.toString().slice(-6).toUpperCase()}` : `#CUST-${identifier.slice(-6).toUpperCase()}`),
      name: existing.name || stat.name || (user ? user.name : 'Guest'),
      email: existing.email || email || (user ? user.email : ''),
      phone: existing.phone || phone || (user ? user.phone : ''),
      group: (existing.group && existing.group !== 'App User') ? existing.group : (user ? 'General' : 'Guest'),
      loyaltyTier: existing.loyaltyTier || 'Bronze',
      totalOrders: Math.max(existing.totalOrders || 0, stat.totalOrders || 0),
      totalSpent: Math.max(existing.totalSpent || 0, stat.totalSpent || 0),
      lastOrderDate: stat.lastOrderDate || existing.lastOrderDate || null,
      status: existing.status || (user && user.isActive === false ? 'Inactive' : 'Active'),
      createdAt: existing.createdAt || (user ? user.createdAt : stat.firstOrderDate) || new Date(),
      loginPlatforms: user ? (user.loginPlatforms || []) : []
    });
  });

  // Add registered app users who haven't ordered yet
  users.forEach(user => {
    const identifier = (user.email || user.phone || user._id.toString()).toLowerCase();
    if (!uniqueCustomersMap.has(identifier)) {
      const userCreatedDate = user.createdAt || (user._id && mongoose.Types.ObjectId.isValid(user._id) ? new mongoose.Types.ObjectId(user._id).getTimestamp() : new Date());
      contextByIdentifier.set(identifier, { manualCustomer: null, user, orderStat: null });
      addCustomerToMap(identifier, {
        _id: user._id.toString(),
        customerId: `#CUST-${user._id.toString().slice(-6).toUpperCase()}`,
        name: user.name || (user.email ? user.email.split('@')[0] : 'Customer'),
        email: user.email || '',
        phone: user.phone || '',
        group: 'General',
        loyaltyTier: 'Bronze',
        totalOrders: 0,
        totalSpent: 0,
        lastOrderDate: null,
        status: user.isActive ? 'Active' : 'Inactive',
        loginPlatforms: user.loginPlatforms || [],
        createdAt: userCreatedDate,
        updatedAt: user.updatedAt || userCreatedDate,
      });
    }
  });

  // Compute RFM Segmentation & Stats
  const now = new Date();
  const todayYmd = toLocalYmd(now);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59, 999);

  let totalOrdersSum = 0;
  let totalSpentSum = 0;
  let newCustomersCount = 0;
  let newCustomersLastMonthCount = 0;

  const breakdown = {
    todaySignups: 0,
    webCount: 0,
    appCount: 0,
    manualCount: 0,
    guestCheckoutCount: 0,
    socialCount: 0,
    adminCount: 0
  };

  const enrichedCustomers = Array.from(uniqueCustomersMap.entries()).map(([identifier, c]) => {
    const ctx = contextByIdentifier.get(identifier) || {};
    const acq = resolveAcquisition(ctx);
    const user = ctx.user || null;

    const orders = Number(c.totalOrders || 0);
    const spent = Number(c.totalSpent || 0);
    totalOrdersSum += orders;
    totalSpentSum += spent;

    const createdAt = acq.registeredAt ? new Date(acq.registeredAt) : (c.createdAt ? new Date(c.createdAt) : null);
    const lastOrder = c.lastOrderDate ? new Date(c.lastOrderDate) : null;

    if (createdAt && createdAt >= startOfMonth) {
      newCustomersCount++;
    } else if (createdAt && createdAt >= startOfLastMonth && createdAt <= endOfLastMonth) {
      newCustomersLastMonthCount++;
    }

    if (createdAt && toLocalYmd(createdAt) === todayYmd) breakdown.todaySignups++;
    if (acq.registrationPlatform === 'web' || acq.loginPlatforms.includes('web')) breakdown.webCount++;
    if (acq.registrationPlatform === 'app' || acq.loginPlatforms.includes('app')) breakdown.appCount++;
    if (acq.registrationSource === 'manual') breakdown.manualCount++;
    else if (acq.registrationSource === 'guest_checkout') breakdown.guestCheckoutCount++;
    else if (['google', 'apple', 'facebook'].includes(acq.registrationSource)) breakdown.socialCount++;
    else if (acq.registrationSource === 'admin') breakdown.adminCount++;

    const tier = (c.loyaltyTier || 'Bronze').toLowerCase();
    const daysSinceLastOrder = lastOrder ? Math.floor((now - lastOrder) / (1000 * 60 * 60 * 24)) : null;

    let segment = 'Regular';
    let tag = 'Regular Customer';
    let badge = null;

    if (spent >= 100 || orders >= 5 || ['vip', 'gold', 'platinum'].includes(tier)) {
      segment = 'VIP';
      badge = 'VIP';
      tag = orders >= 3 ? 'Frequent Customer' : 'VIP Customer';
    } else if (orders >= 3) {
      segment = 'Frequent';
      badge = 'Frequent';
      tag = 'Frequent Customer';
    } else if (orders >= 2) {
      segment = 'Loyal';
      badge = null;
      tag = 'Loyal Customer';
    } else if (createdAt && createdAt >= startOfMonth) {
      segment = 'New';
      badge = 'New';
      tag = 'New this month';
    } else if (orders <= 1) {
      segment = 'New';
      badge = 'New';
      tag = 'First time customer';
    } else if (daysSinceLastOrder !== null && daysSinceLastOrder > 45) {
      segment = 'Inactive';
      badge = null;
      tag = 'Inactive Customer';
    }

    const uidStr = user?._id ? user._id.toString() : null;
    const normEmailStr = (c.email || user?.email || '').toLowerCase().trim();
    const auditDev =
      (uidStr && auditDeviceByUserId.get(uidStr)) ||
      (normEmailStr && auditDeviceByEmail.get(normEmailStr)) ||
      null;
    const rawCustDevs = Array.isArray(ctx.orderStat?.customerDeviceContexts)
      ? ctx.orderStat.customerDeviceContexts.filter(Boolean)
      : [];
    const latestCustDev = rawCustDevs.length > 0 ? rawCustDevs[rawCustDevs.length - 1] : null;
    const orderDev = normalizeTelemetryDevice(latestCustDev);
    const mergedTelemetry = mergeTelemetrySnapshots([auditDev, orderDev]);
    const lastTelemetry = mergedTelemetry
      ? {
          ip: mergedTelemetry.ip,
          os: mergedTelemetry.os,
          deviceType: mergedTelemetry.deviceType,
          browser: mergedTelemetry.browser,
          locationDisplay: mergedTelemetry.locationDisplay,
          networkCarrier: mergedTelemetry.networkCarrier,
          networkType: mergedTelemetry.networkType
        }
      : null;

    return {
      ...c,
      createdAt: createdAt || c.createdAt,
      registeredAt: createdAt || c.createdAt,
      registrationSource: acq.registrationSource,
      registrationPlatform: acq.registrationPlatform,
      registrationDeviceOs: acq.registrationDeviceOs,
      socialProviders: acq.socialProviders,
      loginPlatforms: acq.loginPlatforms,
      isEmailVerified: user ? Boolean(user.isEmailVerified) : false,
      lastLogin: user?.lastLogin || null,
      loyaltyPoints: user?.loyaltyPoints || 0,
      savedAddressesCount: user?.savedAddresses?.length || 0,
      referralCode: user?.referralCode || null,
      hasAccount: Boolean(user),
      lastTelemetry,
      segment,
      tag,
      badge,
      totalOrders: orders,
      totalSpent: Math.round(spent * 100) / 100
    };
  });

  const customerGrowth = newCustomersLastMonthCount > 0 
    ? Math.round(((newCustomersCount - newCustomersLastMonthCount) / newCustomersLastMonthCount) * 100) 
    : (newCustomersCount > 0 ? 100 : 0);

  const stats = {
    totalCustomers: enrichedCustomers.length,
    newCustomers: newCustomersCount,
    loyaltyMembers: enrichedCustomers.filter(c => c.loyaltyTier && c.loyaltyTier.toLowerCase() !== 'bronze').length,
    repeatCustomers: enrichedCustomers.filter(c => c.totalOrders > 1).length,
    totalOrders: totalOrdersSum,
    totalSpent: Math.round(totalSpentSum * 100) / 100,
    customerGrowthPct: customerGrowth > 0 ? `↑ ${customerGrowth}%` : (customerGrowth < 0 ? `↓ ${Math.abs(customerGrowth)}%` : '0%'),
    breakdown
  };

  return { customers: enrichedCustomers, stats };
};

export const getCustomers = asyncHandler(async (req, response) => {
  const { restaurantId } = req.params;

  // Resolve slug/name to ObjectId if needed
  const isObjectId = /^[a-fA-F0-9]{24}$/.test(restaurantId);
  let actualRestaurantId = restaurantId;
  
  const RestaurantModel = req.getModel?.('Restaurant') || Restaurant;

  if (!isObjectId) {
    const restaurant = await RestaurantModel.findOne({ 
      $or: [
        { slug: new RegExp(`^${restaurantId}`, 'i') }, 
        { name: new RegExp(`^${restaurantId}$`, 'i') }
      ] 
    }).lean();
    if (!restaurant) throw new AppError('Restaurant not found', 404);
    actualRestaurantId = restaurant._id.toString();
  }

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, actualRestaurantId);
  }

  // Retrieve base enriched list & stats (from cache if warm, otherwise computed)
  const cacheKey = `crm:customers:${req.tenantDb?.name || 'default'}:${actualRestaurantId}`;
  const { customers, stats } = await getOrCompute(cacheKey, actualRestaurantId, CRM_CACHE_TTL_MS, () =>
    computeRestaurantCustomers(req, actualRestaurantId)
  );

  let resultCustomers = [...customers];

  // Optional Filtering
  if (req.query.search) {
    const q = req.query.search.toLowerCase().trim();
    resultCustomers = resultCustomers.filter(c => 
      (c.name && c.name.toLowerCase().includes(q)) ||
      (c.email && c.email.toLowerCase().includes(q)) ||
      (c.phone && c.phone.includes(q)) ||
      (c.customerId && c.customerId.toLowerCase().includes(q))
    );
  }

  if (req.query.segment) {
    const seg = req.query.segment.toLowerCase();
    resultCustomers = resultCustomers.filter(c => c.segment && c.segment.toLowerCase() === seg);
  }

  if (req.query.tier) {
    const tier = req.query.tier.toLowerCase();
    resultCustomers = resultCustomers.filter(c => (c.loyaltyTier || 'bronze').toLowerCase() === tier);
  }

  if (req.query.platform) {
    const plat = req.query.platform.toLowerCase();
    resultCustomers = resultCustomers.filter(c => {
      const isApp = c.registrationPlatform === 'app' || (Array.isArray(c.loginPlatforms) && c.loginPlatforms.includes('app'));
      if (plat === 'android' || plat === 'ios') return isApp && c.registrationDeviceOs === plat;
      if (plat === 'app') return isApp;
      return c.registrationPlatform === plat || (Array.isArray(c.loginPlatforms) && c.loginPlatforms.includes(plat));
    });
  }

  if (req.query.registrationSource) {
    const src = req.query.registrationSource.toLowerCase();
    resultCustomers = resultCustomers.filter(c => {
      if (src === 'social') return ['google', 'apple', 'facebook'].includes(c.registrationSource);
      return (c.registrationSource || '').toLowerCase() === src;
    });
  }

  if (req.query.date) {
    const targetYmd = String(req.query.date).trim();
    resultCustomers = resultCustomers.filter(c => toLocalYmd(c.createdAt) === targetYmd);
  } else if (req.query.dateFrom || req.query.dateTo) {
    const fromYmd = req.query.dateFrom ? String(req.query.dateFrom).trim() : null;
    const toYmd = req.query.dateTo ? String(req.query.dateTo).trim() : null;
    resultCustomers = resultCustomers.filter(c => {
      const ymd = toLocalYmd(c.createdAt);
      if (!ymd) return false;
      if (fromYmd && ymd < fromYmd) return false;
      if (toYmd && ymd > toYmd) return false;
      return true;
    });
  }

  // Sorting
  const sortBy = (req.query.sortBy || 'newest').toLowerCase();
  resultCustomers.sort((a, b) => {
    const timeA = new Date(a.createdAt || a.lastOrderDate || 0).getTime();
    const timeB = new Date(b.createdAt || b.lastOrderDate || 0).getTime();

    if (sortBy === 'oldest') {
      return timeA - timeB;
    }
    if (sortBy === 'most_orders') {
      const diff = (Number(b.totalOrders) || 0) - (Number(a.totalOrders) || 0);
      if (diff !== 0) return diff;
      return (Number(b.totalSpent) || 0) - (Number(a.totalSpent) || 0);
    }
    if (sortBy === 'highest_spent') {
      const diff = (Number(b.totalSpent) || 0) - (Number(a.totalSpent) || 0);
      if (diff !== 0) return diff;
      return (Number(b.totalOrders) || 0) - (Number(a.totalOrders) || 0);
    }
    if (sortBy === 'recent_order') {
      const orderTimeA = new Date(a.lastOrderDate || 0).getTime();
      const orderTimeB = new Date(b.lastOrderDate || 0).getTime();
      if (orderTimeB !== orderTimeA) return orderTimeB - orderTimeA;
      return timeB - timeA;
    }
    if (sortBy === 'name') {
      return (a.name || '').localeCompare(b.name || '');
    }

    // Default 'newest'
    if (timeB !== timeA) return timeB - timeA;
    return (Number(b.totalOrders) || 0) - (Number(a.totalOrders) || 0);
  });

  // Optional Pagination (if requested by client infinite scroll / pagination)
  if (req.query.page) {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 20);
    const skip = (page - 1) * limit;
    const paginated = resultCustomers.slice(skip, skip + limit);
    return res.success(response, {
      data: paginated,
      stats,
      pagination: res.buildPagination(page, limit, resultCustomers.length)
    });
  }

  // Standard full array return (100% backward compatible for existing web & mobile builds)
  res.success(response, { data: resultCustomers, stats });
});

export const getCustomerProfile = asyncHandler(async (req, response) => {
  const { restaurantId, customerId } = req.params;

  const isObjectIdRest = /^[a-fA-F0-9]{24}$/.test(restaurantId);
  let actualRestaurantId = restaurantId;
  
  const RestaurantModel = req.getModel?.('Restaurant') || Restaurant;
  const OrderModel = req.getModel?.('Order') || Order;
  const CustomerModel = req.getModel?.('Customer') || Customer;
  const UserModel = req.getModel?.('User') || User;
  const CouponModel = req.getModel?.('Coupon') || Coupon;

  if (!isObjectIdRest) {
    const restaurant = await RestaurantModel.findOne({ 
      $or: [
        { slug: new RegExp(`^${restaurantId}`, 'i') }, 
        { name: new RegExp(`^${restaurantId}$`, 'i') }
      ] 
    }).lean();
    if (!restaurant) throw new AppError('Restaurant not found', 404);
    actualRestaurantId = restaurant._id.toString();
  }

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, actualRestaurantId);
  }

  const escapeRegex = (str) => String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const isObjectId = mongoose.Types.ObjectId.isValid(customerId);
  let customer = null;
  let user = null;

  if (isObjectId) {
    [customer, user] = await Promise.all([
      CustomerModel.findOne({ _id: customerId, restaurantId: actualRestaurantId }).lean(),
      UserModel.findById(customerId).select('+signupIp').lean()
    ]);
  }

  // If user not found by ID, try finding by customer email or phone
  if (!user && customer) {
    const orConditions = [];
    if (customer.email) orConditions.push({ email: { $regex: new RegExp(`^${escapeRegex(customer.email.trim())}$`, 'i') } });
    if (customer.phone) {
      orConditions.push({ phone: customer.phone });
      const cleanDigits = String(customer.phone).replace(/\D/g, '');
      if (cleanDigits.length >= 10) {
        orConditions.push({ phone: { $regex: new RegExp(`${escapeRegex(cleanDigits.slice(-10))}$`) } });
      }
    }
    if (orConditions.length > 0) {
      user = await UserModel.findOne({ $or: orConditions }).select('+signupIp').lean();
    }
  } else if (!user && !customer && customerId) {
    // Check if customerId is an email or phone belonging to a registered User or Manual Customer
    const isEmail = customerId.includes('@');
    const cleanDigits = String(customerId).replace(/\D/g, '');
    const lookupOr = [];
    if (isEmail) {
      lookupOr.push({ email: { $regex: new RegExp(`^${escapeRegex(customerId.trim())}$`, 'i') } });
    } else if (!customerId.startsWith('guest-') && cleanDigits.length >= 10) {
      lookupOr.push({ phone: customerId });
      lookupOr.push({ phone: { $regex: new RegExp(`${escapeRegex(cleanDigits.slice(-10))}$`) } });
    }
    if (lookupOr.length > 0) {
      [customer, user] = await Promise.all([
        CustomerModel.findOne({ restaurantId: actualRestaurantId, $or: lookupOr }).lean(),
        UserModel.findOne({ $or: lookupOr }).select('+signupIp').lean()
      ]);
    }
  }

  // If customer is neither in Customer nor User, they are a pure Guest
  if (!customer && !user) {
    const isEmail = customerId.includes('@');
    const isGuestName = customerId.startsWith('guest-');
    const guestName = isGuestName ? customerId.slice(6).replace(/\b\w/g, (l) => l.toUpperCase()) : 'Guest Customer';
    customer = {
      _id: customerId,
      customerId: `#CUST-${customerId.slice(-6).toUpperCase()}`,
      name: guestName,
      email: isEmail ? customerId : '',
      phone: (!isEmail && !isGuestName) ? customerId : '',
      group: 'Guest',
      loyaltyTier: 'Bronze',
      status: 'Active',
      loginPlatforms: []
    };
  } else if (!customer && user) {
    customer = {
      _id: user._id,
      customerId: `#CUST-${user._id.toString().slice(-6).toUpperCase()}`,
      name: user.name,
      email: user.email,
      phone: user.phone,
      group: 'General',
      loyaltyTier: 'Bronze',
      status: user.isActive === false ? 'Inactive' : 'Active',
      loginPlatforms: user.loginPlatforms || []
    };
  } else if (customer && user) {
    customer = {
      ...customer,
      name: customer.name || user.name,
      email: customer.email || user.email,
      phone: customer.phone || user.phone,
      status: customer.status || (user.isActive === false ? 'Inactive' : 'Active'),
      loginPlatforms: user.loginPlatforms || customer.loginPlatforms || []
    };
  }

  // Find orders for this customer by email, phone, or userId
  const orderQuery = { restaurantId: new mongoose.Types.ObjectId(actualRestaurantId) };
  const orConditions = [];
  
  if (user && user._id) orConditions.push({ userId: user._id });
  const targetEmail = customer.email || user?.email;
  if (targetEmail) {
    orConditions.push({ customerEmail: { $regex: new RegExp(`^${escapeRegex(targetEmail.trim())}$`, 'i') } });
  }
  const targetPhone = customer.phone || user?.phone;
  if (targetPhone) {
    orConditions.push({ customerPhone: targetPhone });
    const phoneDigits = String(targetPhone).replace(/\D/g, '');
    if (phoneDigits.length >= 10) {
      orConditions.push({ customerPhone: { $regex: new RegExp(`${escapeRegex(phoneDigits.slice(-10))}$`) } });
    }
  }
  
  if (orConditions.length > 0) {
    orderQuery.$or = orConditions;
  } else if (customer.name) {
    orderQuery.customerName = { $regex: new RegExp(`^${escapeRegex(customer.name.trim())}$`, 'i') };
  }

  // Project relevant fields for profile order history and calculation
  const orders = await OrderModel.find(orderQuery)
    .select('orderNumber total subtotal tax deliveryFee tip serviceFee packagingFee discount loyaltyDiscount couponCode orderType orderSource deviceContext address customerName customerEmail customerPhone createdAt status items loyaltyPointsEarned loyaltyPointsUsed paymentMethod paymentStatus isRemake parentOrderId remakeReason')
    .sort({ createdAt: -1 })
    .lean();

  const totalOrders = orders.length;
  let totalSpent = 0;
  let totalSavings = 0;
  let totalCouponsUsed = 0;
  let cancelledOrders = 0;

  const orderTypes = { delivery: 0, pickup: 0, dine_in: 0 };
  const orderPlatformBreakdown = { web: 0, app: 0, pos: 0 };
  const paymentMethodMap = new Map();
  const favoriteItemsMap = new Map();
  let lastKnownLocation = null;

  orders.forEach(order => {
    totalSpent += (order.total || 0);
    if (order.couponCode) totalCouponsUsed++;
    totalSavings += (order.discount || 0) + (order.loyaltyDiscount || 0);
    if (['cancelled', 'failed'].includes(String(order.status || '').toLowerCase())) {
      cancelledOrders++;
    }

    if (order.orderType) {
      orderTypes[order.orderType] = (orderTypes[order.orderType] || 0) + 1;
    }

    const normPlat = normalizePlatformValue(order.orderSource);
    if (normPlat && Object.prototype.hasOwnProperty.call(orderPlatformBreakdown, normPlat)) {
      orderPlatformBreakdown[normPlat]++;
    }

    const payKey = (order.paymentMethod || 'unknown').toLowerCase();
    const prevPay = paymentMethodMap.get(payKey) || { method: payKey, count: 0, total: 0 };
    prevPay.count += 1;
    prevPay.total += Number(order.total || 0);
    paymentMethodMap.set(payKey, prevPay);

    if (Array.isArray(order.items)) {
      order.items.forEach(item => {
        const rawItemName = typeof item.name === 'object' ? item.name?.name : item.name;
        const itemName = String(rawItemName || '').trim();
        if (!itemName) return;
        const key = itemName.toLowerCase();
        const qty = Number(item.quantity || 1);
        const lineTotal = Number(item.lineTotal || (Number(item.price || 0) * qty) || 0);
        const prevItem = favoriteItemsMap.get(key) || { name: itemName, quantity: 0, orderCount: 0, totalSpent: 0 };
        prevItem.quantity += qty;
        prevItem.orderCount += 1;
        prevItem.totalSpent += lineTotal;
        favoriteItemsMap.set(key, prevItem);
      });
    }

    if (!lastKnownLocation && order.address && order.orderType === 'delivery' && order.address !== 'Pickup at Restaurant') {
      const parts = String(order.address).split(',').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        lastKnownLocation = parts.slice(-2).join(', ').replace(/\s+\d{5}(-\d{4})?$/, '').trim();
      }
    }
  });

  if (!lastKnownLocation && user?.savedAddresses?.length > 0) {
    const defAddr = user.savedAddresses.find(a => a.isDefault) || user.savedAddresses[0];
    if (defAddr?.address) {
      const parts = String(defAddr.address).split(',').map(p => p.trim()).filter(Boolean);
      if (parts.length >= 2) {
        lastKnownLocation = parts.slice(-2).join(', ').replace(/\s+\d{5}(-\d{4})?$/, '').trim();
      }
    }
  }

  const now = new Date();
  const aov = totalOrders > 0 ? (totalSpent / totalOrders).toFixed(2) : '0.00';
  const lastOrderDate = totalOrders > 0 ? orders[0].createdAt : null;
  const firstOrderDate = totalOrders > 0 ? orders[orders.length - 1].createdAt : null;
  const daysSinceLastOrder = lastOrderDate ? Math.max(0, Math.floor((now - new Date(lastOrderDate)) / (1000 * 60 * 60 * 24))) : null;

  let preferredOrderType = 'delivery';
  if (totalOrders > 0 && Object.keys(orderTypes).length > 0) {
    preferredOrderType = Object.keys(orderTypes).reduce((a, b) => orderTypes[a] >= orderTypes[b] ? a : b);
  }

  // Backfill customer name/email/phone from latest order if missing on guest record
  if (orders.length > 0) {
    if ((!customer.name || customer.name === 'Guest Customer') && orders[0].customerName) {
      customer.name = orders[0].customerName;
    }
    if (!customer.email && orders[0].customerEmail) {
      customer.email = orders[0].customerEmail;
    }
    if (!customer.phone && orders[0].customerPhone) {
      customer.phone = orders[0].customerPhone;
    }
  }

  const isManualDoc = Boolean(customer && customer.restaurantId);
  const acq = resolveAcquisition({
    user,
    manualCustomer: isManualDoc ? customer : null,
    orders
  });

  const daysSinceRegistered = acq.registeredAt
    ? Math.max(0, Math.floor((now - new Date(acq.registeredAt)) / (1000 * 60 * 60 * 24)))
    : null;

  customer = {
    ...customer,
    createdAt: acq.registeredAt || customer.createdAt,
    registeredAt: acq.registeredAt || customer.createdAt,
    registrationSource: acq.registrationSource,
    registrationPlatform: acq.registrationPlatform,
    registrationDeviceOs: acq.registrationDeviceOs,
    socialProviders: acq.socialProviders,
    loginPlatforms: acq.loginPlatforms,
    isEmailVerified: user ? Boolean(user.isEmailVerified) : false,
    lastLogin: user?.lastLogin || null,
    referralCode: user?.referralCode || null,
    hasAccount: Boolean(user)
  };

  let referredByUser = null;
  let referredCount = 0;
  if (user) {
    const [refParent, refCnt] = await Promise.all([
      user.referredBy ? UserModel.findById(user.referredBy).select('name email').lean() : Promise.resolve(null),
      UserModel.countDocuments({ referredBy: user._id })
    ]);
    referredByUser = refParent;
    referredCount = refCnt || 0;
  }

  const favoriteItems = Array.from(favoriteItemsMap.values())
    .sort((a, b) => b.quantity - a.quantity || b.totalSpent - a.totalSpent)
    .slice(0, 5)
    .map(item => ({ ...item, totalSpent: Math.round(item.totalSpent * 100) / 100 }));

  const paymentMethodBreakdown = Array.from(paymentMethodMap.values())
    .sort((a, b) => b.count - a.count)
    .map(p => ({ ...p, total: Math.round(p.total * 100) / 100 }));

  // Loyalty history
  let loyaltyHistory = [];
  let currentPoints = user ? (user.loyaltyPoints || 0) : 0;
  
  orders.forEach(order => {
    if (order.loyaltyPointsEarned > 0) {
      loyaltyHistory.push({
        description: `Earned from Order #${order.orderNumber || order._id.toString().slice(-6).toUpperCase()}`,
        points: order.loyaltyPointsEarned,
        createdAt: order.createdAt
      });
    }
    if (order.loyaltyPointsUsed > 0) {
      loyaltyHistory.push({
        description: `Redeemed on Order #${order.orderNumber || order._id.toString().slice(-6).toUpperCase()}`,
        points: -order.loyaltyPointsUsed,
        createdAt: order.createdAt
      });
    }
  });

  loyaltyHistory.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  // Promo history
  let promoHistory = [];
  const searchIds = [
    user ? user._id : null,
    customer && mongoose.Types.ObjectId.isValid(customer._id) ? customer._id : null
  ].filter(Boolean);

  if (searchIds.length > 0) {
    promoHistory = await CouponModel.find({
      $or: [
        { specificRestaurant: new mongoose.Types.ObjectId(actualRestaurantId) },
        { specificRestaurant: null }
      ],
      applicableUsers: { $in: searchIds }
    }).sort({ createdAt: -1 }).lean();
  }

  const sourceLabels = {
    manual: 'Manual Signup',
    guest_checkout: 'Guest Checkout (Auto-Account)',
    google: 'Google Sign-In',
    apple: 'Apple Sign-In',
    facebook: 'Facebook Sign-In',
    admin: 'Added by Admin',
    unknown: 'Direct'
  };

  const timeline = [];
  if (acq.registeredAt) {
    const platLabel = acq.registrationPlatform === 'app'
      ? (acq.registrationDeviceOs === 'ios' ? 'Mobile App (iOS)' : acq.registrationDeviceOs === 'android' ? 'Mobile App (Android)' : 'Mobile App')
      : acq.registrationPlatform === 'web'
        ? 'Website'
        : acq.registrationPlatform === 'pos'
          ? 'POS'
          : acq.registrationPlatform === 'admin'
            ? 'Admin CRM'
            : 'Unknown Platform';
    timeline.push({
      type: 'registered',
      title: `Account Registered (${sourceLabels[acq.registrationSource] || 'Direct'})`,
      subtitle: `Via ${platLabel}`,
      timestamp: acq.registeredAt
    });
  }

  orders.slice(0, 25).forEach(order => {
    const orderDevice = isMerchantTelemetryContext(order.deviceContext, order.orderSource, order.isRemake)
      ? null
      : normalizeTelemetryDevice(order.deviceContext, order.address !== 'Pickup at Restaurant' ? order.address : null);
    timeline.push({
      type: 'order',
      orderId: order._id,
      orderNumber: order.orderNumber || String(order._id).slice(-6).toUpperCase(),
      total: Number(order.total || 0),
      status: order.status,
      orderType: order.orderType,
      orderSource: normalizePlatformValue(order.orderSource) || order.orderSource || 'web',
      title: `Placed Order #${order.orderNumber || String(order._id).slice(-6).toUpperCase()} ($${Number(order.total || 0).toFixed(2)})`,
      subtitle: `${(order.orderType || 'delivery').replace('_', ' ')} • ${order.status}`,
      device: orderDevice,
      timestamp: order.createdAt
    });
  });

  // Fetch customer audit logs (device, IP, network carrier, geolocation, auth & order events)
  const auditOrConditions = [];
  if (user && user._id) {
    auditOrConditions.push({ userId: user._id }, { 'actor.userId': user._id });
  }
  if (targetEmail) {
    auditOrConditions.push({ 'actor.email': { $regex: new RegExp(`^${escapeRegex(targetEmail.trim())}$`, 'i') } });
  }
  if (targetPhone) {
    auditOrConditions.push({ 'actor.phone': targetPhone });
    const phoneDigits = String(targetPhone).replace(/\D/g, '');
    if (phoneDigits.length >= 10) {
      auditOrConditions.push({ 'actor.phone': { $regex: new RegExp(`${escapeRegex(phoneDigits.slice(-10))}$`) } });
    }
  }
  if (orders.length > 0) {
    auditOrConditions.push({
      orderId: { $in: orders.slice(0, 50).map((o) => o._id) },
      actorType: 'customer'
    });
  }

  const auditLogs = auditOrConditions.length > 0
    ? await AuditLog.find({
        $and: [
          { actorType: 'customer' },
          { $or: auditOrConditions },
          {
            $or: [
              { restaurantId: new mongoose.Types.ObjectId(actualRestaurantId) },
              { restaurantId: null }
            ]
          }
        ]
      })
        .sort({ timestamp: -1 })
        .limit(35)
        .lean()
        .catch(() => [])
    : [];

  // Aggregate unique IPs, devices, networks, locations, and audit events
  const telemetryEntries = [];
  const auditEvents = [];

  auditLogs.forEach((log) => {
    const dev = normalizeTelemetryDevice(log.device, log.metadata?.deliveryAddress);
    if (dev) {
      telemetryEntries.push({ ...dev, timestamp: log.timestamp, source: 'audit', event: log.event });
    }
    auditEvents.push({
      _id: log._id,
      event: log.event,
      action: log.action,
      severity: log.severity || 'info',
      message: log.message,
      orderId: log.orderId || null,
      orderNumber: log.orderNumber || null,
      timestamp: log.timestamp,
      device: dev
    });
  });

  orders.slice(0, 50).forEach((order) => {
    if (isMerchantTelemetryContext(order.deviceContext, order.orderSource, order.isRemake)) {
      return;
    }
    const dev = normalizeTelemetryDevice(
      order.deviceContext,
      order.address && order.orderType === 'delivery' && order.address !== 'Pickup at Restaurant' ? order.address : null
    );
    if (dev) {
      telemetryEntries.push({ ...dev, timestamp: order.createdAt, source: 'order', event: 'ORDER_CREATE' });
    }
  });

  telemetryEntries.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));

  let latestTelemetry = mergeTelemetrySnapshots(telemetryEntries);
  if (user?.signupIp) {
    if (!latestTelemetry) {
      latestTelemetry = {
        ip: user.signupIp,
        platform: acq.registrationPlatform !== 'unknown' ? acq.registrationPlatform : null,
        deviceType: null,
        os: null,
        browser: null,
        city: null,
        region: null,
        country: null,
        locationDisplay: null,
        networkCarrier: null,
        networkType: null,
        userAgent: null
      };
    } else if (!latestTelemetry.ip) {
      latestTelemetry.ip = user.signupIp;
    }
  }

  const ipMap = new Map();
  const deviceMap = new Map();
  const networkMap = new Map();
  const locationSet = new Set();

  if (user?.signupIp) {
    ipMap.set(user.signupIp, { ip: user.signupIp, count: 1, lastSeen: acq.registeredAt });
  }

  telemetryEntries.forEach((entry) => {
    if (entry.ip) {
      const prev = ipMap.get(entry.ip) || { ip: entry.ip, count: 0, lastSeen: entry.timestamp };
      prev.count += 1;
      if (entry.timestamp && (!prev.lastSeen || new Date(entry.timestamp) > new Date(prev.lastSeen))) {
        prev.lastSeen = entry.timestamp;
      }
      ipMap.set(entry.ip, prev);
    }

    if (entry.os || entry.browser || entry.deviceType) {
      const devKey = `${entry.os || ''}|${entry.browser || ''}|${entry.deviceType || ''}`;
      const prevDev = deviceMap.get(devKey) || {
        deviceType: entry.deviceType || 'Desktop',
        os: entry.os || 'Unknown OS',
        browser: entry.browser || 'Web Browser',
        platform: entry.platform || 'web',
        count: 0,
        lastSeen: entry.timestamp
      };
      prevDev.count += 1;
      if (entry.timestamp && (!prevDev.lastSeen || new Date(entry.timestamp) > new Date(prevDev.lastSeen))) {
        prevDev.lastSeen = entry.timestamp;
      }
      deviceMap.set(devKey, prevDev);
    }

    if (entry.networkCarrier || entry.networkType) {
      const netKey = `${entry.networkCarrier || ''}|${entry.networkType || ''}`;
      const prevNet = networkMap.get(netKey) || {
        carrier: entry.networkCarrier || null,
        networkType: entry.networkType || null,
        count: 0,
        lastSeen: entry.timestamp
      };
      prevNet.count += 1;
      if (entry.timestamp && (!prevNet.lastSeen || new Date(entry.timestamp) > new Date(prevNet.lastSeen))) {
        prevNet.lastSeen = entry.timestamp;
      }
      networkMap.set(netKey, prevNet);
    }

    if (entry.locationDisplay) {
      locationSet.add(entry.locationDisplay);
    }
  });

  // Add customer auth/security audit events to timeline
  auditEvents
    .filter((ev) => ['CUSTOMER_LOGIN', 'CUSTOMER_SOCIAL_LOGIN', 'CUSTOMER_REGISTER', 'LOGIN_LOCKOUT'].includes(ev.event))
    .slice(0, 15)
    .forEach((ev) => {
      timeline.push({
        type: 'audit',
        event: ev.event,
        severity: ev.severity,
        title: ev.event === 'LOGIN_LOCKOUT'
          ? 'Security: Account Temporarily Locked'
          : ev.event === 'CUSTOMER_REGISTER'
            ? 'Registered Account'
            : ev.event === 'CUSTOMER_SOCIAL_LOGIN'
              ? 'Signed In (Social Auth)'
              : 'Signed In to Account',
        subtitle: ev.message,
        device: ev.device,
        timestamp: ev.timestamp
      });
    });

  const telemetry = {
    latest: latestTelemetry,
    uniqueIps: Array.from(ipMap.values()).sort((a, b) => new Date(b.lastSeen || 0) - new Date(a.lastSeen || 0)).slice(0, 10),
    uniqueDevices: Array.from(deviceMap.values()).sort((a, b) => new Date(b.lastSeen || 0) - new Date(a.lastSeen || 0)).slice(0, 8),
    uniqueNetworks: Array.from(networkMap.values()).sort((a, b) => new Date(b.lastSeen || 0) - new Date(a.lastSeen || 0)).slice(0, 8),
    uniqueLocations: Array.from(locationSet).slice(0, 8),
    auditEvents: auditEvents.slice(0, 25)
  };

  loyaltyHistory.slice(0, 15).forEach(tx => {
    timeline.push({
      type: 'loyalty',
      points: tx.points,
      title: tx.description,
      subtitle: `${tx.points > 0 ? '+' : ''}${tx.points} loyalty pts`,
      timestamp: tx.createdAt
    });
  });

  promoHistory.slice(0, 10).forEach(promo => {
    timeline.push({
      type: 'promo',
      code: promo.code,
      title: `Promo Issued: ${promo.code}`,
      subtitle: promo.type === 'percentage' ? `${promo.value}% OFF` : `$${promo.value} OFF`,
      timestamp: promo.createdAt
    });
  });

  if (user?.lastLogin && (!acq.registeredAt || Math.abs(new Date(user.lastLogin) - new Date(acq.registeredAt)) > 60000)) {
    timeline.push({
      type: 'login',
      title: 'Last Account Sign-In',
      subtitle: acq.loginPlatforms.length > 0 ? `Platforms: ${acq.loginPlatforms.join(', ')}` : 'Active session',
      timestamp: user.lastLogin
    });
  }

  timeline.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));

  const profileData = {
    customer,
    acquisition: {
      registeredAt: acq.registeredAt,
      daysSinceRegistered,
      registrationSource: acq.registrationSource,
      registrationPlatform: acq.registrationPlatform,
      registrationDeviceOs: acq.registrationDeviceOs,
      socialProviders: acq.socialProviders,
      loginPlatforms: acq.loginPlatforms,
      isEmailVerified: user ? Boolean(user.isEmailVerified) : false,
      lastLogin: user?.lastLogin || null,
      hasPushEnabled: Boolean(user?.fcmTokens?.length),
      referralCode: user?.referralCode || null,
      referredByName: referredByUser?.name || null,
      referredCount,
      hasAccount: Boolean(user)
    },
    telemetry,
    stats: {
      totalOrders,
      totalSpent: Math.round(totalSpent * 100) / 100,
      aov,
      lastOrderDate,
      firstOrderDate,
      daysSinceLastOrder,
      cancelledOrders,
      preferredOrderType,
      lastKnownLocation,
      totalSavings: Math.round(totalSavings * 100) / 100,
      totalCouponsUsed,
      orderChannelBreakdown: orderTypes,
      orderPlatformBreakdown,
      paymentMethodBreakdown
    },
    favoriteItems,
    savedAddresses: user?.savedAddresses || [],
    timeline: timeline.slice(0, 60),
    orders: orders.slice(0, 50),
    loyalty: {
      tier: customer.loyaltyTier || 'Bronze',
      points: currentPoints,
      referralCode: user?.referralCode || null,
      referredCount,
      history: loyaltyHistory
    },
    promos: promoHistory
  };

  res.success(response, { data: profileData });
});

export const createCustomer = asyncHandler(async (req, response) => {
  const { restaurantId } = req.params;

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, restaurantId);
  }

  const CustomerModel = req.getModel?.('Customer') || Customer;

  const count = await CustomerModel.countDocuments({ restaurantId });
  const customerId = `#CUST${1000 + count + 1}`;

  const customer = await CustomerModel.create({
    ...req.body,
    restaurantId,
    customerId
  });

  invalidateRestaurant(restaurantId);
  res.success(response, customer, 201);
});

export const updateCustomer = asyncHandler(async (req, response) => {
  const { restaurantId, customerId } = req.params;

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, restaurantId);
  }

  const CustomerModel = req.getModel?.('Customer') || Customer;
  const UserModel = req.getModel?.('User') || User;
  
  let customer = null;
  try {
    customer = await CustomerModel.findOneAndUpdate(
      { _id: customerId, restaurantId },
      req.body,
      { new: true, runValidators: true }
    );
  } catch (err) {
    // Ignore CastError if customerId is not a valid ObjectId
  }

  if (!customer) {
    let user = null;
    const isValidId = mongoose.Types.ObjectId.isValid(customerId);
    if (isValidId) {
      user = await UserModel.findById(customerId);
    }
    
    const count = await CustomerModel.countDocuments({ restaurantId });
    const generatedCustId = `#CUST${1000 + count + 1}`;
    
    const newCustomerData = {
      restaurantId,
      customerId: generatedCustId,
      name: req.body.name || (user ? user.name : 'Guest'),
      email: req.body.email || (user ? user.email : (customerId.includes('@') ? customerId : '')),
      phone: req.body.phone || (user ? user.phone : (!customerId.includes('@') ? customerId : '')),
      group: req.body.group || (user ? 'General' : 'Guest'),
      loyaltyTier: req.body.loyaltyTier || 'Bronze',
      status: req.body.status || 'Active',
      ...req.body
    };
    
    if (isValidId) {
      newCustomerData._id = customerId;
    }
    
    customer = await CustomerModel.create(newCustomerData);
  }

  invalidateRestaurant(restaurantId);
  res.success(response, customer);
});

export const deleteCustomer = asyncHandler(async (req, response) => {
  const { restaurantId, customerId } = req.params;

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, restaurantId);
  }

  const CustomerModel = req.getModel?.('Customer') || Customer;

  const customer = await CustomerModel.findOneAndUpdate(
    { _id: customerId, restaurantId },
    { isDeleted: true },
    { new: true }
  );
  
  if (!customer) throw new AppError('Customer not found', 404);

  invalidateRestaurant(restaurantId);
  res.success(response, null, 204);
});

export const bulkUpdateCustomers = asyncHandler(async (req, response) => {
  const { restaurantId } = req.params;
  const { customerIds, updateData } = req.body;

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, restaurantId);
  }

  if (!customerIds || !Array.isArray(customerIds) || customerIds.length === 0) {
    throw new AppError('No customers selected', 400);
  }

  const CustomerModel = req.getModel?.('Customer') || Customer;
  const UserModel = req.getModel?.('User') || User;

  for (const custId of customerIds) {
    let customer = await CustomerModel.findOneAndUpdate(
      { _id: custId, restaurantId },
      { $set: updateData },
      { new: true }
    );
    if (!customer) {
      const isValidId = mongoose.Types.ObjectId.isValid(custId);
      let user = null;
      if (isValidId) user = await UserModel.findById(custId).lean();
      const count = await CustomerModel.countDocuments({ restaurantId });
      const generatedCustId = `#CUST${1000 + count + 1}`;
      await CustomerModel.create({
        restaurantId,
        customerId: generatedCustId,
        name: user ? user.name : 'Customer',
        email: user ? user.email : '',
        phone: user ? user.phone : '',
        group: 'General',
        ...updateData,
        ...(isValidId ? { _id: custId } : {})
      });
    }
  }

  invalidateRestaurant(restaurantId);
  res.success(response, { message: `${customerIds.length} customers updated successfully` });
});

export const bulkDeleteCustomers = asyncHandler(async (req, response) => {
  const { restaurantId } = req.params;
  const { customerIds } = req.body;

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, restaurantId);
  }

  if (!customerIds || !Array.isArray(customerIds) || customerIds.length === 0) {
    throw new AppError('No customers selected', 400);
  }

  const CustomerModel = req.getModel?.('Customer') || Customer;
  const UserModel = req.getModel?.('User') || User;

  for (const custId of customerIds) {
    let customer = await CustomerModel.findOneAndUpdate(
      { _id: custId, restaurantId },
      { $set: { isDeleted: true } },
      { new: true }
    );
    if (!customer) {
      const isValidId = mongoose.Types.ObjectId.isValid(custId);
      let user = null;
      if (isValidId) user = await UserModel.findById(custId).lean();
      const count = await CustomerModel.countDocuments({ restaurantId });
      await CustomerModel.create({
        restaurantId,
        customerId: `#CUST${1000 + count + 1}`,
        name: user ? user.name : 'Customer',
        email: user ? user.email : '',
        phone: user ? user.phone : '',
        isDeleted: true,
        ...(isValidId ? { _id: custId } : {})
      });
    }
  }

  invalidateRestaurant(restaurantId);
  res.success(response, { message: `${customerIds.length} customers deleted successfully` });
});

export const sendPromo = asyncHandler(async (req, response) => {
  const { restaurantId } = req.params;
  const { userIds, message, title, discountType, discountValue } = req.body;

  if (req.user.role === 'merchant') {
    ensureCanManageRestaurant(req.user, restaurantId);
  }

  if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
    throw new AppError('No users selected to send promo to', 400);
  }

  const NotificationModel = req.getModel?.('Notification') || Notification;
  const CouponModel = req.getModel?.('Coupon') || Coupon;

  const notifications = [];
  const coupons = [];

  for (const uid of userIds) {
    const uniqueCode = `PROMO${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    
    coupons.push({
      specificRestaurant: restaurantId,
      code: uniqueCode,
      name: title || 'Special Offer',
      promoType: 'Offer',
      type: discountType || 'percentage',
      value: discountValue || 10,
      description: message || 'Special discount for you',
      isActive: true,
      channels: ['Mobile', 'Web'],
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      maxUses: 1,
      applicableUsers: [uid],
    });

    const notificationPromise = createNotification(
      uid,
      title || 'Special Offer from Restaurant',
      `${message}\n\nUse Code: ${uniqueCode}`,
      'promotion',
      null,
      req.app.get('io'),
      req.getModel
    );
    notifications.push(notificationPromise);
  }

  if (coupons.length > 0) {
    await CouponModel.insertMany(coupons);
  }
  
  if (notifications.length > 0) {
    await Promise.all(notifications);
  }

  invalidateRestaurant(restaurantId);
  res.success(response, { message: `Promotion and coupons sent to ${userIds.length} customers` });
});

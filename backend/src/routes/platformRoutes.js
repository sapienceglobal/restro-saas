import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { protect, authorize } from '../middleware/auth.js';
import * as platformController from '../controllers/platformController.js';
import { rateLimitKeyGenerator } from '../utils/deviceInfo.js';

const router = Router();

const onboardLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: rateLimitKeyGenerator,
  validate: { keyGeneratorIpFallback: false },
  message: { success: false, message: 'Too many store provisioning requests. Please try again later.' }
});

const lookupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: rateLimitKeyGenerator,
  validate: { keyGeneratorIpFallback: false },
  message: { success: false, message: 'Too many lookup requests. Please wait 15 minutes.' }
});

// ── Public Platform & Storefront Resolution ─────────────────────────────────
router.get('/public-directory', platformController.getPublicDirectory);
router.get('/public-config', platformController.getPublicPlatformConfig);
router.get('/check-subdomain', platformController.checkSubdomain);
router.post('/onboard', onboardLimiter, platformController.onboardRestaurant);
router.post('/merchant-lookup', lookupLimiter, platformController.lookupMerchantByEmail);
router.get('/storefront/:identifier', platformController.getPublicStorefront);
router.get('/mobile-config/:tenantId', platformController.getMobileWhiteLabelConfig);
router.get('/verify-domain-caddy', platformController.verifyDomainForCaddy);
router.get('/health-scale', platformController.getScaleHealth);

// ── Merchant Store & Theme Management ───────────────────────────────────────
router.get('/my-store', protect, authorize('merchant', 'admin'), platformController.getMyStore);
router.put('/my-store/theme', protect, authorize('merchant', 'admin'), platformController.updateMyStoreTheme);
router.put('/my-store/domain', protect, authorize('merchant', 'admin'), platformController.updateMyStoreDomain);
router.post('/my-store/domain/verify', protect, authorize('merchant', 'admin'), platformController.verifyMyStoreDomain);
router.get('/my-store/billing', protect, authorize('merchant', 'admin'), platformController.getMyStoreBilling);
router.post('/my-store/billing/subscribe', protect, authorize('merchant', 'admin'), platformController.subscribeMyStorePlan);
router.post('/my-store/billing/confirm', protect, authorize('merchant', 'admin'), platformController.confirmMyStoreSubscription);
router.get('/my-store/stripe-connect', protect, authorize('merchant', 'admin'), platformController.getMyStripeConnectStatus);
router.put('/my-store/stripe-connect', protect, authorize('merchant', 'admin'), platformController.updateMyStripeConnect);
router.post('/my-store/stripe-connect/onboard', protect, authorize('merchant', 'admin'), platformController.createMyStripeConnectLink);

// ── Super Admin Control Plane ───────────────────────────────────────────────
router.get('/super/overview', protect, authorize('admin'), platformController.getSuperOverview);
router.get('/super/tenants', protect, authorize('admin'), platformController.listSuperTenants);
router.post('/super/tenants', protect, authorize('admin'), platformController.createSuperTenant);
router.patch('/super/tenants/:tenantId', protect, authorize('admin'), platformController.updateSuperTenant);
router.post('/super/tenants/:tenantId/impersonate', protect, authorize('admin'), platformController.impersonateTenant);
router.get('/super/invoices', protect, authorize('admin'), platformController.listSuperInvoices);
router.post('/super/invoices/generate', protect, authorize('admin'), platformController.generateSuperInvoice);
router.get('/super/audit-logs', protect, authorize('admin'), platformController.getSuperAuditLogs);

export default router;

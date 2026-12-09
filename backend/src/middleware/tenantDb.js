import {
  bindTenantContext,
  getAllowedTenantIds,
  getCachedTenant,
  normalizeTenantId,
  resolveTenantFromHost
} from '../utils/tenant.js';

/**
 * Resolve the request tenant and bind req.getModel(modelName).
 *
 * Priority:
 * 1. FORCE_TENANT_ID / DEPLOYMENT_TENANT_ID (single-tenant deployment lock)
 * 2. x-tenant-id header (validated against Control Plane cache)
 * 3. x-tenant-host or host header (subdomain / custom domain lookup)
 * 4. Default to 'marketplace' (Control Plane)
 */
export default async (req, res, next) => {
  try {
    if (req.tenantDb && req.getModel) return next();

    const forcedTenant = process.env.FORCE_TENANT_ID || process.env.DEPLOYMENT_TENANT_ID;
    if (forcedTenant) {
      bindTenantContext(req, forcedTenant);
      return next();
    }

    const headerTenantId = req.headers['x-tenant-id'];
    if (headerTenantId) {
      const normalized = normalizeTenantId(headerTenantId);
      const allowed = getAllowedTenantIds();
      if (!allowed.has(normalized)) {
        bindTenantContext(req, 'marketplace');
        return next();
      }
      const meta = getCachedTenant(normalized);
      if (meta?.subscriptionStatus === 'suspended' && !req.path.startsWith('/platform/super')) {
        return res.status(403).json({
          success: false,
          message: 'Restaurant subscription is suspended. Please contact platform support.'
        });
      }
      bindTenantContext(req, normalized);
      return next();
    }

    const hostTenant = resolveTenantFromHost(req.headers['x-tenant-host'] || req.headers.host);
    if (hostTenant) {
      if (hostTenant.subscriptionStatus === 'suspended' && !req.path.startsWith('/platform/super')) {
        return res.status(403).json({
          success: false,
          message: 'Restaurant subscription is suspended. Please contact platform support.'
        });
      }
      bindTenantContext(req, hostTenant.tenantId);
      return next();
    }

    bindTenantContext(req, 'marketplace');
    return next();
  } catch (error) {
    return res.status(error.statusCode || 400).json({
      success: false,
      message: error.message || 'Invalid tenant'
    });
  }
};

import jwt from 'jsonwebtoken';
import { AppError } from './errorHandler.js';
import { bindTenantContext } from '../utils/tenant.js';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  if (process.env.NODE_ENV === 'production') {
    console.error('[FATAL] JWT_SECRET environment variable is not set. Refusing to start in production with an insecure default.');
    process.exit(1);
  } else {
    console.warn('[AUTH] WARNING: JWT_SECRET is not set. Using insecure default — NOT SAFE FOR PRODUCTION.');
  }
}
const resolvedJwtSecret = JWT_SECRET || 'DEV_MARKETPLACE_JWT_SECRET';

export const clearAuthCookies = (res, req) => {
  if (!res || typeof res.cookie !== 'function') return;
  const isHttps = Boolean(
    req && (
      req.secure ||
      req.headers?.['x-forwarded-proto'] === 'https' ||
      req.protocol === 'https'
    )
  );

  const secureCookie = process.env.COOKIE_SECURE === 'true' ||
    (process.env.COOKIE_SECURE !== 'false' && process.env.NODE_ENV === 'production' && isHttps);

  const clearCookieOptions = {
    httpOnly: true,
    secure: secureCookie,
    sameSite: secureCookie ? 'none' : 'lax',
    expires: new Date(0),
    path: '/'
  };

  res.cookie('token', '', clearCookieOptions);
  res.cookie('marketplace_token', '', clearCookieOptions);
};

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token || req.cookies?.marketplace_token) {
    token = req.cookies.token || req.cookies.marketplace_token;
  }

  if (!token) {
    return next(new AppError('Not authorized, no token provided', 401));
  }

  try {
    const decoded = jwt.verify(token, resolvedJwtSecret);
    const forcedTenant = process.env.FORCE_TENANT_ID;
    const tokenTenant = forcedTenant || decoded.tenantId || 'marketplace';

    bindTenantContext(req, tokenTenant);

    const user = await req.getModel('User').findById(decoded.id).select('-password -salt');

    if (!user) {
      clearAuthCookies(res, req);
      return next(new AppError('Not authorized, user not found', 401));
    }

    if (!user.isActive) {
      clearAuthCookies(res, req);
      return next(new AppError('Your account has been deactivated. Contact support.', 403));
    }

    if ((decoded.tokenVersion || 0) !== (user.tokenVersion || 0)) {
      clearAuthCookies(res, req);
      return next(new AppError('Session expired. Please log in again.', 401));
    }

    // Allow Super Admin (in Control Plane) to target a specific tenant via header or JWT claim
    const impersonateTarget = decoded.impersonatedTenantId || req.headers['x-impersonate-tenant'];
    if (user.role === 'admin' && impersonateTarget && impersonateTarget !== 'marketplace') {
      bindTenantContext(req, impersonateTarget);
    }

    req.user = user;
    req.authMeta = {
      impersonatedBy: decoded.impersonatedBy || null,
      tokenTenant
    };
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      clearAuthCookies(res, req);
      return next(new AppError('Not authorized, token failed', 401));
    }
    return next(error);
  }
};

export const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token || req.cookies?.marketplace_token) {
    token = req.cookies.token || req.cookies.marketplace_token;
  }

  if (!token) return next();

  try {
    const decoded = jwt.verify(token, resolvedJwtSecret);
    const forcedTenant = process.env.FORCE_TENANT_ID;
    bindTenantContext(req, forcedTenant || decoded.tenantId || 'marketplace');
    const user = await req.getModel('User').findById(decoded.id).select('-password -salt');
    if (user && user.isActive && (decoded.tokenVersion || 0) === (user.tokenVersion || 0)) {
      req.user = user;
    }
  } catch (_error) {
    // Ignore invalid tokens for optional auth
  }
  return next();
};

export const authorize = (...roles) => {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('Forbidden: Insufficient privileges', 403));
    }
    return next();
  };
};

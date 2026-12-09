import mongoose from 'mongoose';
import PlatformTenant from '../models/PlatformTenant.js';

const TENANT_ID_PATTERN = /^[a-z0-9][a-z0-9_-]{0,62}$/i;
const DB_PREFIX = process.env.TENANT_DB_PREFIX || 'sapience_tenant_';
const MASTER_TENANT_IDS = new Set(['marketplace', 'control_plane']);

// Control-plane backed in-memory caches for fast tenant & domain resolution
const tenantMapBySlug = new Map();
const tenantMapByDomain = new Map();
const dynamicTenants = new Set();

// Optional Redis write-through client (active when REDIS_URL is configured and `redis` pkg is present)
let redisClient = null;
const initOptionalRedis = async () => {
  if (!process.env.REDIS_URL || redisClient) return;
  try {
    const mod = await import('redis').catch(() => null);
    if (!mod?.createClient) return;
    const client = mod.createClient({ url: process.env.REDIS_URL });
    client.on('error', () => {});
    await client.connect();
    redisClient = client;
  } catch {
    redisClient = null;
  }
};

export const getCacheStats = () => ({
  mode: redisClient?.isOpen ? 'redis+memory' : 'memory',
  redisConfigured: Boolean(process.env.REDIS_URL),
  tenantsCached: tenantMapBySlug.size,
  customDomainsCached: tenantMapByDomain.size,
});

export const getDbPrefix = () => DB_PREFIX;

export const normalizeTenantId = (tenantId) => {
  let raw = String(tenantId || 'marketplace').trim().toLowerCase();
  if (raw.startsWith(DB_PREFIX)) {
    raw = raw.slice(DB_PREFIX.length);
  }
  return raw || 'marketplace';
};

export const upsertTenantCache = (doc) => {
  if (!doc || !doc.tenantId) return;
  const tenantId = normalizeTenantId(doc.tenantId);
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  tenantMapBySlug.set(tenantId, plain);
  dynamicTenants.add(tenantId);

  if (plain.subdomain) {
    tenantMapBySlug.set(normalizeTenantId(plain.subdomain), plain);
  }
  if (plain.customDomain) {
    const cleanDomain = String(plain.customDomain).toLowerCase().trim().replace(/:\d+$/, '');
    if (cleanDomain) {
      tenantMapByDomain.set(cleanDomain, plain);
      if (redisClient?.isOpen) {
        redisClient.set(`sapience:domain:${cleanDomain}`, JSON.stringify(plain), { EX: 3600 }).catch(() => {});
      }
    }
  }
  if (redisClient?.isOpen) {
    redisClient.set(`sapience:tenant:${tenantId}`, JSON.stringify(plain), { EX: 3600 }).catch(() => {});
  }
};

export const removeTenantCache = (tenantId) => {
  const normalized = normalizeTenantId(tenantId);
  const existing = tenantMapBySlug.get(normalized);
  tenantMapBySlug.delete(normalized);
  dynamicTenants.delete(normalized);
  if (existing?.subdomain) tenantMapBySlug.delete(normalizeTenantId(existing.subdomain));
  if (existing?.customDomain) {
    const cleanDomain = String(existing.customDomain).toLowerCase().trim().replace(/:\d+$/, '');
    tenantMapByDomain.delete(cleanDomain);
    if (redisClient?.isOpen) redisClient.del(`sapience:domain:${cleanDomain}`).catch(() => {});
  }
  if (redisClient?.isOpen) redisClient.del(`sapience:tenant:${normalized}`).catch(() => {});
};

export const warmTenantCache = async () => {
  await initOptionalRedis();
  tenantMapBySlug.clear();
  tenantMapByDomain.clear();
  dynamicTenants.clear();
  const tenants = await PlatformTenant.find({}).lean();
  for (const t of tenants) {
    upsertTenantCache(t);
  }
  return tenants.length;
};

export const registerTenantId = (tenantId) => {
  if (tenantId) {
    const normalized = normalizeTenantId(tenantId);
    if (TENANT_ID_PATTERN.test(normalized)) {
      dynamicTenants.add(normalized);
    }
  }
};

export const getRegisteredDynamicTenants = () => Array.from(dynamicTenants);

export const getCachedTenant = (tenantId) => {
  if (!tenantId) return null;
  return tenantMapBySlug.get(normalizeTenantId(tenantId)) || null;
};

export const getRegisteredCustomDomains = () => Array.from(tenantMapByDomain.keys());

export const resolveTenantFromHost = (hostHeader = '') => {
  const host = String(hostHeader || '').toLowerCase().trim().replace(/:\d+$/, '');
  if (!host) return null;

  if (tenantMapByDomain.has(host)) {
    return tenantMapByDomain.get(host);
  }

  const platformDomain = (process.env.PLATFORM_DOMAIN || 'sapienceresto.local').toLowerCase();
  const reserved = new Set(['www', 'app', 'admin', 'api', 'localhost', '127.0.0.1']);

  // Subdomain on *.localhost (dev) or *.<PLATFORM_DOMAIN>
  if (host.endsWith('.localhost')) {
    const sub = host.slice(0, -'.localhost'.length);
    if (sub && !reserved.has(sub) && tenantMapBySlug.has(sub)) {
      return tenantMapBySlug.get(sub);
    }
  }
  if (host.endsWith(`.${platformDomain}`)) {
    const sub = host.slice(0, -(`.${platformDomain}`).length);
    if (sub && !reserved.has(sub) && tenantMapBySlug.has(sub)) {
      return tenantMapBySlug.get(sub);
    }
  }
  return null;
};

export const getAllowedTenantIds = () => {
  const configured = (process.env.TENANT_IDS || process.env.ALLOWED_TENANT_IDS || '')
    .split(',')
    .map((tenantId) => normalizeTenantId(tenantId))
    .filter(Boolean);

  return new Set(['marketplace', 'control_plane', ...configured, ...dynamicTenants]);
};

export const resolveTenantId = (tenantId) => {
  const forcedTenantId = process.env.FORCE_TENANT_ID || process.env.DEPLOYMENT_TENANT_ID;
  const resolved = normalizeTenantId(forcedTenantId || tenantId);
  if (MASTER_TENANT_IDS.has(resolved)) return resolved;

  const allowedTenantIds = getAllowedTenantIds();
  if (!TENANT_ID_PATTERN.test(resolved) || !allowedTenantIds.has(resolved)) {
    const error = new Error('Invalid tenant');
    error.statusCode = 400;
    throw error;
  }

  return resolved;
};

export const getTenantConnection = (tenantId) => {
  const resolved = resolveTenantId(tenantId);
  if (MASTER_TENANT_IDS.has(resolved)) return mongoose.connection;

  const cached = tenantMapBySlug.get(resolved);
  const dbName = cached?.dbName || `${DB_PREFIX}${resolved.replace(/[^a-zA-Z0-9_]/g, '_')}`;
  return mongoose.connection.useDb(dbName, { useCache: true });
};

export const getTenantModel = (tenantId, modelName) => {
  const connection = getTenantConnection(tenantId);
  if (connection === mongoose.connection) return mongoose.model(modelName);

  if (!connection.models[modelName]) {
    const defaultModel = mongoose.model(modelName);
    connection.model(modelName, defaultModel.schema);
  }

  return connection.model(modelName);
};

export const bindTenantContext = (req, tenantId) => {
  const resolved = resolveTenantId(tenantId);
  req.tenantId = resolved;
  req.tenantMeta = tenantMapBySlug.get(resolved) || null;
  req.tenantDb = getTenantConnection(resolved);

  req.getModel = (modelName) => {
    if (req.tenantDb === mongoose.connection) return mongoose.model(modelName);
    return getTenantModel(resolved, modelName);
  };

  return req;
};

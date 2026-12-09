# Sapience RestaurantCloud — Production Scale, Auto-SSL Custom Domains & Redis Guide

## 1. Unlimited Custom Domains (Zero-Touch SSL via Caddy On-Demand TLS)
Every restaurant provisioned in Control Plane can bind a custom domain (e.g. `order.bombaybistro.com`):
1. Merchant enters their domain in `/merchant-admin/location-settings`.
2. Control Plane gives the merchant two DNS records:
   - `CNAME`: `order.bombaybistro.com` -> `shops.sapienceresto.com`
   - `TXT`: `_sapience.order.bombaybistro.com` -> `<verificationToken>`
3. Once DNS resolves, Caddy (`infra/Caddyfile`) automatically validates incoming TLS handshakes via:
   ```
   GET http://127.0.0.1:5050/api/platform/verify-domain-caddy?domain=<host>
   ```
   - Returns **HTTP 200** if the domain belongs to an active non-suspended tenant (issuing a free Let's Encrypt certificate on first request).
   - Returns **HTTP 404** for unknown/suspended domains.
4. `web/src/proxy.js` forwards the `Host` header to `/site/<tenant>/<page>`, transparently serving the tenant's theme and live menu.

## 2. Alternative Edge: Cloudflare for SaaS (Custom Hostnames)
1. Enable **Cloudflare for SaaS** on `sapienceresto.com`.
2. Set Fallback Origin to `shops.sapienceresto.com` pointing to your VPS IP running Caddy/PM2.
3. Call Cloudflare Custom Hostnames API (`POST /zones/:zone_id/custom_hostnames`) when a merchant saves a domain in `/api/platform/my-store/domain`.

## 3. Redis Multi-Instance Tenant Cache
Set `REDIS_URL=redis://127.0.0.1:6379` in `backend/.env` (and install optional `redis` npm package if deploying across multiple API nodes).
- `backend/src/utils/tenant.js` automatically detects `REDIS_URL` during `warmTenantCache()` and performs write-through sync for `sapience:tenant:<slug>` and `sapience:domain:<host>`.
- Without `REDIS_URL`, it runs cleanly on the fast in-memory Control-Plane `Map` with zero external dependencies.

## 4. Production Process Start (PM2)
```bash
pm2 start infra/ecosystem.config.cjs --env production
caddy run --config infra/Caddyfile
```

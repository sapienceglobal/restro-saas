# restro-saas (Sapience RestaurantCloud)

Multi-tenant SaaS restaurant commerce platform: self-serve tenant onboarding (`/launch`), 30 live customizable storefront themes (`/site/[tenant]/[page]` & wildcard custom domain routing), isolated per-tenant MongoDB databases (`sapience_tenant_*`), Merchant Admin, Cloud POS, real-time Socket.io KDS, Super Admin Control Plane, and white-label Flutter apps.

## Isolation & Default Ports

| Service | PM2 App Name | Default Port | Database |
| :--- | :--- | :--- | :--- |
| Backend API & Socket.io | `restro-saas-backend` | `5050` | `sapience_control_plane` + `sapience_tenant_<slug>` |
| Next.js Web Platform | `restro-saas-web` | `3050` | Connects to `:5050` |

## VPS Deployment (PM2)

1. Configure `backend/.env` from `backend/.env.example` and `web/.env.local` from `web/.env.example`.
2. Install dependencies & build:
   ```bash
   cd backend && npm ci --omit=dev
   cd ../web && npm ci && npm run build
   ```
3. Launch isolated PM2 processes without disturbing existing apps:
   ```bash
   cd ..
   pm2 start ecosystem.config.cjs --env production
   pm2 save
   ```

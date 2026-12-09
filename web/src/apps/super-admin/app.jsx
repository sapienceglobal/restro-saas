/* Super Admin — 100% Control Plane Live Modules */
import GlobalDashboardLive from "./overrides/GlobalDashboardLive";
import TenantDirectoryLive from "./overrides/TenantDirectoryLive";
import DomainManagementLive from "./overrides/DomainManagementLive";
import ThemeCatalogLive from "./overrides/ThemeCatalogLive";
import SubscriptionPlansAndInvoicesLive from "./overrides/SubscriptionPlansAndInvoicesLive";
import FeatureEntitlementsLive from "./overrides/FeatureEntitlementsLive";
import AppProvisioningLive from "./overrides/AppProvisioningLive";
import SystemHealthLive from "./overrides/SystemHealthLive";
import SuperSecurityAndAuditLive from "./overrides/SuperSecurityAndAuditLive";

export const APP = {
  slug: "super-admin",
  base: "/super-admin",
  kind: "sidebar",
  theme: "",
  title: "Super Admin",
  brand: "Sapience Cloud",
  brandSub: "Platform Super Admin",
};

export const SCREENS = [
  { id: "global-dashboard", label: "Global Dashboard", icon: "home", group: "Overview", C: GlobalDashboardLive },
  { id: "tenant-directory", label: "Tenant Directory", icon: "building", group: "Tenants", C: TenantDirectoryLive },
  { id: "domain-management", label: "Domain & Auto-SSL", icon: "globe", group: "Tenants", C: DomainManagementLive },
  { id: "app-provisioning", label: "Mobile App Provisioning", icon: "phone", group: "Tenants", C: AppProvisioningLive },

  { id: "subscription-plans", label: "Plans & MRR Revenue", icon: "layers", group: "Billing", C: SubscriptionPlansAndInvoicesLive },
  { id: "subscription-invoices", label: "Invoices Ledger", icon: "receipt", group: "Billing", C: SubscriptionPlansAndInvoicesLive },
  { id: "feature-entitlements", label: "Feature Entitlements", icon: "key", group: "Billing", C: FeatureEntitlementsLive },

  { id: "theme-catalog", label: "30-Theme Catalog", icon: "palette", group: "Platform & Ops", C: ThemeCatalogLive },
  { id: "system-health", label: "System & Cache Health", icon: "activity", group: "Platform & Ops", C: SystemHealthLive },
  { id: "audit-logs", label: "Security, 2FA & Audit", icon: "shield", group: "Platform & Ops", C: SuperSecurityAndAuditLive },

  // Legacy deep-link aliases mapped cleanly to live Control Plane components
  { id: "tenant-details", label: "Tenant Details", icon: "store", group: "Tenants", hidden: true, C: TenantDirectoryLive },
  { id: "tenant-lifecycle-actions", label: "Tenant Lifecycle", icon: "refresh", group: "Tenants", hidden: true, C: TenantDirectoryLive },
  { id: "tenant-impersonation-approvals", label: "Impersonation", icon: "eye", group: "Tenants", hidden: true, C: TenantDirectoryLive },
  { id: "coupons-trials", label: "Trials & Plans", icon: "gift", group: "Billing", hidden: true, C: SubscriptionPlansAndInvoicesLive },
  { id: "revenue-analytics", label: "Revenue Analytics", icon: "chart", group: "Billing", hidden: true, C: SubscriptionPlansAndInvoicesLive },
  { id: "failed-billing-dunning", label: "Billing Dunning", icon: "alert", group: "Billing", hidden: true, C: SubscriptionPlansAndInvoicesLive },
  { id: "refunds-credits", label: "Invoices", icon: "undo", group: "Billing", hidden: true, C: SubscriptionPlansAndInvoicesLive },
  { id: "payment-provider-configuration", label: "Payment Gateway", icon: "card", group: "Platform & Ops", hidden: true, C: SubscriptionPlansAndInvoicesLive },
  { id: "tax-configuration", label: "Tax Config", icon: "percent", group: "Platform & Ops", hidden: true, C: SubscriptionPlansAndInvoicesLive },
  { id: "tenant-usage-metering", label: "Tenant Usage", icon: "activity", group: "Platform & Ops", hidden: true, C: GlobalDashboardLive },
  { id: "integration-catalog", label: "Integrations", icon: "plug", group: "Platform & Ops", hidden: true, C: AppProvisioningLive },
  { id: "api-keys-webhooks", label: "Webhooks & Auto-SSL", icon: "code", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
  { id: "job-queue-monitoring", label: "Cache & Workers", icon: "server", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
  { id: "security-dashboard", label: "Security Dashboard", icon: "shield", group: "Platform & Ops", hidden: true, C: SuperSecurityAndAuditLive },
  { id: "role-templates", label: "Role Templates", icon: "users", group: "Platform & Ops", hidden: true, C: SuperSecurityAndAuditLive },
  { id: "platform-staff", label: "Platform Staff", icon: "user", group: "Platform & Ops", hidden: true, C: SuperSecurityAndAuditLive },
  { id: "support-cases", label: "Platform Audits", icon: "life", group: "Platform & Ops", hidden: true, C: SuperSecurityAndAuditLive },
  { id: "announcements", label: "Announcements", icon: "mega", group: "Platform & Ops", hidden: true, C: GlobalDashboardLive },
  { id: "email-templates", label: "Email Config", icon: "mail", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
  { id: "sms-push-templates", label: "Push Config", icon: "msg", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
  { id: "data-retention", label: "Data Retention", icon: "db", group: "Platform & Ops", hidden: true, C: SuperSecurityAndAuditLive },
  { id: "privacy-requests", label: "Privacy", icon: "lock", group: "Platform & Ops", hidden: true, C: SuperSecurityAndAuditLive },
  { id: "regional-settings", label: "Regional Settings", icon: "globe", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
  { id: "backup-restore-policy", label: "Backups", icon: "refresh", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
  { id: "global-configuration", label: "Global Config", icon: "gear", group: "Platform & Ops", hidden: true, C: SystemHealthLive },
];

/* Support & Partner — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import SupportDashboard from "./screens/SupportDashboard";
import TenantCaseList from "./screens/TenantCaseList";
import CaseDetail from "./screens/CaseDetail";
import KnowledgeBase from "./screens/KnowledgeBase";
import EscalationQueue from "./screens/EscalationQueue";
import SlaMonitoring from "./screens/SlaMonitoring";
import BillingDispute from "./screens/BillingDispute";
import AccessRequest from "./screens/AccessRequest";
import ConsentImpersonationLog from "./screens/ConsentImpersonationLog";
import PartnerDashboard from "./screens/PartnerDashboard";
import ReferredTenants from "./screens/ReferredTenants";
import CommissionStatements from "./screens/CommissionStatements";
import PartnerOnboarding from "./screens/PartnerOnboarding";
import PartnerTeamAccess from "./screens/PartnerTeamAccess";
import PartnerAnalytics from "./screens/PartnerAnalytics";

export const APP = {
  slug: "support-partner",
  base: "/support-partner",
  kind: "sidebar",
  theme: "",
  title: "Support & Partner",
  brand: "Sapience",
  brandSub: "Support & Partner portal",
  searchPh: "Search cases, tenants, articles…",
  logo: (
    <>
      <span className="logo">S</span>
    </>
  ),
  ctx: null,
  sbFoot: (
    <>
      <div className="sb-foot">
        <span className="av" style={{ background: "#C2501A" }}>PS</span>
        <div className="f1 flex-1 min-w-0 tx">
          <div className="sm text-sm2 b font-b">Priya Shah</div>
          <div className="xs text-xs2 m text-ink-3">Support L2 · Online</div>
        </div>
        <Icon name="logout" size={17} />
      </div>
    </>
  ),
  topLeft: null,
  topRight: (
    <>
      <span className="badge ok hide-m">Available</span>
      <button className="ibtn">
        <Icon name="bell" size={19} />
        <span className="pill-count">3</span>
      </button>
      <span className="av" style={{ background: "#C2501A" }}>PS</span>
    </>
  ),
};

export const SCREENS = [
  { id: "support-dashboard", label: "Support dashboard", icon: "home", group: "Support desk", C: SupportDashboard },
  { id: "tenant-case-list", label: "Tenant case list", icon: "list", group: "Support desk", C: TenantCaseList },
  { id: "case-detail", label: "Case detail", icon: "msg", group: "Support desk", C: CaseDetail },
  { id: "knowledge-base", label: "Knowledge base", icon: "book", group: "Support desk", C: KnowledgeBase },
  { id: "escalation-queue", label: "Escalation queue", icon: "arrowUR", group: "Support desk", C: EscalationQueue },
  { id: "sla-monitoring", label: "SLA monitoring", icon: "timer", group: "Support desk", C: SlaMonitoring },
  { id: "billing-dispute", label: "Billing dispute", icon: "receipt", group: "Support desk", C: BillingDispute },
  { id: "access-request", label: "Access request", icon: "key", group: "Access & audit", C: AccessRequest },
  { id: "consent-impersonation-log", label: "Consent / impersonation log", icon: "eye", group: "Access & audit", C: ConsentImpersonationLog },
  { id: "partner-dashboard", label: "Partner dashboard", icon: "brief", group: "Partner portal", C: PartnerDashboard },
  { id: "referred-tenants", label: "Referred tenants", icon: "store", group: "Partner portal", C: ReferredTenants },
  { id: "commission-statements", label: "Commission statements", icon: "doc", group: "Partner portal", C: CommissionStatements },
  { id: "partner-onboarding", label: "Partner onboarding", icon: "plus", group: "Partner portal", C: PartnerOnboarding },
  { id: "partner-team-access", label: "Partner team access", icon: "users", group: "Partner portal", C: PartnerTeamAccess },
  { id: "partner-analytics", label: "Partner analytics", icon: "chart", group: "Partner portal", C: PartnerAnalytics },
];

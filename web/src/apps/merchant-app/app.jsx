/* Merchant app — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */

import SignInMfa from "./screens/SignInMfa";
import BranchSelector from "./screens/BranchSelector";
import Dashboard from "./screens/Dashboard";
import IncomingOrders from "./screens/IncomingOrders";
import OrderDetails from "./screens/OrderDetails";
import AcceptReject from "./screens/AcceptReject";
import PreparationStatus from "./screens/PreparationStatus";
import ReadyForPickup from "./screens/ReadyForPickup";
import Dispatch from "./screens/Dispatch";
import MenuAvailability from "./screens/MenuAvailability";
import QuickStockUpdate from "./screens/QuickStockUpdate";
import DailySales from "./screens/DailySales";
import SalesTrends from "./screens/SalesTrends";
import RefundApprovals from "./screens/RefundApprovals";
import StaffAlerts from "./screens/StaffAlerts";
import Notifications from "./screens/Notifications";
import ProfilePermissions from "./screens/ProfilePermissions";
import OfflineSyncStatus from "./screens/OfflineSyncStatus";

export const APP = {
  slug: "merchant-app",
  base: "/merchant-app",
  kind: "phone",
  theme: "mx mx-merchant",
  title: "Merchant app",
  brand: "Sapience for Restaurants",
  brandSub: "Merchant ops mobile · 18 screens",
  searchPh: "Search…",
  logo: (
    <>
      <span className="logo">S</span>
    </>
  ),
  ctx: null,
  sbFoot: null,
  topLeft: null,
  topRight: null,
};

export const SCREENS = [
  { id: "sign-in-mfa", label: "Sign in / MFA", icon: "dot", group: "Access", note: "Staff sign-in with email + password then TOTP / push MFA (required for Owner & Manager roles). Biometric unlock on return.", C: SignInMfa },
  { id: "branch-selector", label: "Branch selector", icon: "dot", group: "Access", note: "Only branches in the user’s membership are listed (branch-scoped RBAC).", C: BranchSelector },
  { id: "dashboard", label: "Dashboard", icon: "dot", group: "Today", note: "At-a-glance KPIs, live queue and alerts. Pull to refresh; values update via realtime channel.", C: Dashboard },
  { id: "incoming-orders", label: "Incoming orders", icon: "dot", group: "Orders", note: "Queue grouped by status. New orders ring until acknowledged; swipe right to accept.", C: IncomingOrders },
  { id: "order-details", label: "Order details", icon: "dot", group: "Orders", note: "Full order with modifiers, notes, customer contact (masked) and payment status.", C: OrderDetails },
  { id: "accept-reject", label: "Accept / reject", icon: "dot", group: "Orders", note: "Accept sets prep time; reject requires a reason and triggers automatic refund + customer notification.", C: AcceptReject },
  { id: "preparation-status", label: "Preparation status", icon: "dot", group: "Orders", note: "Mirrors KDS station progress. Manager can extend ETA (customer notified).", C: PreparationStatus },
  { id: "ready-for-pickup", label: "Ready for pickup", icon: "dot", group: "Orders", note: "Ready shelf with pickup codes. Verifies code before handing over.", C: ReadyForPickup },
  { id: "dispatch", label: "Dispatch", icon: "dot", group: "Orders", note: "Assign in-house rider or request third-party courier; shows rider ETA to store.", C: Dispatch },
  { id: "menu-availability", label: "Menu availability", icon: "dot", group: "Menu", note: "Instant 86 toggles synced to web, app, POS, QR and aggregators.", C: MenuAvailability },
  { id: "quick-stock-update", label: "Quick stock update", icon: "dot", group: "Menu", note: "Scan or search ingredient, adjust count with reason. Writes to stock ledger.", C: QuickStockUpdate },
  { id: "daily-sales", label: "Daily sales", icon: "dot", group: "Reports", note: "End-of-day summary by channel, tender and hour. Shareable PDF.", C: DailySales },
  { id: "sales-trends", label: "Sales trends", icon: "dot", group: "Reports", note: "Week / month trends with comparison and top items.", C: SalesTrends },
  { id: "refund-approvals", label: "Refund approvals", icon: "dot", group: "Approvals", note: "Requests above the staff threshold require manager approval with PIN/biometric.", C: RefundApprovals },
  { id: "staff-alerts", label: "Staff alerts", icon: "dot", group: "Approvals", note: "Operational alerts: device offline, long tickets, cash variance, late clock-ins.", C: StaffAlerts },
  { id: "notifications", label: "Notifications", icon: "dot", group: "Account", note: "Configure which events push to this device and quiet hours.", C: Notifications },
  { id: "profile-permissions", label: "Profile / permissions", icon: "dot", group: "Account", note: "Shows role and effective permissions per branch (read-only for non-owners).", C: ProfilePermissions },
  { id: "offline-sync-status", label: "Offline / sync status", icon: "dot", group: "Account", note: "Queued actions are idempotent; conflicts surface for manual resolution.", C: OfflineSyncStatus },
];

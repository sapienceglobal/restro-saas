/* Merchant Admin — 100% Production-Wired Modules */
import DashboardLive from "./overrides/DashboardLive";
import MenuItemsLive from "./overrides/MenuItemsLive";
import OrderInboxLive from "./overrides/OrderInboxLive";
import DomainSettingsLive from "./overrides/DomainSettingsLive";
import StoreOperationsAndHoursLive from "./overrides/StoreOperationsAndHoursLive";
import ReservationsLive from "./overrides/ReservationsLive";
import TablesAndQrLive from "./overrides/TablesAndQrLive";
import PosOrdersAndDrawerLive from "../pos/overrides/PosOrdersAndDrawerLive";
import KdsStationConfigLive from "../kds/overrides/KdsStationConfigLive";
import InventoryLive from "./overrides/InventoryLive";
import SuppliersLive from "./overrides/SuppliersLive";
import CustomersCrmLive from "./overrides/CustomersCrmLive";
import LoyaltyAndReferralsLive from "./overrides/LoyaltyAndReferralsLive";
import CouponsOffersLive from "./overrides/CouponsOffersLive";
import CampaignsAndCmsLive from "./overrides/CampaignsAndCmsLive";
import SupportMessagesLive from "./overrides/SupportMessagesLive";
import SalesAnalyticsLive from "./overrides/SalesAnalyticsLive";
import StaffManagementLive from "./overrides/StaffManagementLive";
import MerchantSecurityLive from "./overrides/MerchantSecurityLive";
import BillingSubscriptionLive from "./overrides/BillingSubscriptionLive";
import StoreThemeEditor from "./overrides/StoreThemeEditor";

export const APP = {
  slug: "merchant-admin",
  base: "/merchant-admin",
  kind: "sidebar",
  theme: "",
  title: "Merchant Admin",
  brand: "Restaurant Admin",
  brandSub: "Sapience Cloud",
};

export const SCREENS = [
  { id: "dashboard", label: "Dashboard", icon: "home", group: "Overview", C: DashboardLive },
  { id: "order-inbox", label: "Live Order Inbox", icon: "bag", group: "Orders & POS", C: OrderInboxLive },
  { id: "pos-sales-overview", label: "POS Receipts & Drawer", icon: "monitor", group: "Orders & POS", C: PosOrdersAndDrawerLive },
  { id: "kitchen-station-setup", label: "Kitchen KDS Config", icon: "chef", group: "Orders & POS", C: KdsStationConfigLive },

  { id: "menu-items", label: "Menu & Categories", icon: "book", group: "Menu & Dining", C: MenuItemsLive },
  { id: "table-map", label: "Tables & Dine-In QR", icon: "table", group: "Menu & Dining", C: TablesAndQrLive },
  { id: "reservations", label: "Reservations & Catering", icon: "cal", group: "Menu & Dining", C: ReservationsLive },

  { id: "ingredients", label: "Ingredients & Stock", icon: "box", group: "Inventory", C: InventoryLive },
  { id: "suppliers", label: "Suppliers & Vendors", icon: "truck", group: "Inventory", C: SuppliersLive },

  { id: "customers", label: "Customers CRM", icon: "users", group: "Customers & Growth", C: CustomersCrmLive },
  { id: "coupons-offers", label: "Coupons & Promos", icon: "percent", group: "Customers & Growth", C: CouponsOffersLive },
  { id: "loyalty-rules", label: "Loyalty & Referrals", icon: "award", group: "Customers & Growth", C: LoyaltyAndReferralsLive },
  { id: "campaigns", label: "Marketing & CMS", icon: "mega", group: "Customers & Growth", C: CampaignsAndCmsLive },
  { id: "support-messages", label: "Support Inbox", icon: "msg", group: "Customers & Growth", C: SupportMessagesLive },

  { id: "sales-analytics", label: "Sales Analytics", icon: "chart", group: "Analytics & Team", C: SalesAnalyticsLive },
  { id: "staff-management", label: "Staff & PIN Access", icon: "users", group: "Analytics & Team", C: StaffManagementLive },
  { id: "security-audit", label: "Security, 2FA & Audit", icon: "shield", group: "Analytics & Team", C: MerchantSecurityLive },

  { id: "store-theme-editor", label: "30-Theme Store Editor", icon: "palette", group: "Settings & Billing", C: StoreThemeEditor },
  { id: "location-settings", label: "Domain & DNS", icon: "globe", group: "Settings & Billing", C: DomainSettingsLive },
  { id: "opening-hours-holidays", label: "Hours, Taxes & Modes", icon: "clock", group: "Settings & Billing", C: StoreOperationsAndHoursLive },
  { id: "billing-subscription", label: "Plan & Invoices", icon: "card", group: "Settings & Billing", C: BillingSubscriptionLive },

  // Clean aliases for legacy deep links so zero static mockups remain reachable
  { id: "location-overview", label: "Store Operations", icon: "store", group: "Settings & Billing", hidden: true, C: StoreOperationsAndHoursLive },
  { id: "service-mode-settings", label: "Service Modes", icon: "layers", group: "Settings & Billing", hidden: true, C: StoreOperationsAndHoursLive },
  { id: "delivery-zones-fees", label: "Delivery & Fees", icon: "pin", group: "Settings & Billing", hidden: true, C: StoreOperationsAndHoursLive },
  { id: "pickup-settings", label: "Pickup Settings", icon: "bag", group: "Settings & Billing", hidden: true, C: StoreOperationsAndHoursLive },
  { id: "delivery-dispatch", label: "Delivery Dispatch", icon: "truck", group: "Orders & POS", hidden: true, C: OrderInboxLive },
  { id: "menu-categories", label: "Menu Categories", icon: "list", group: "Menu & Dining", hidden: true, C: MenuItemsLive },
  { id: "item-variants", label: "Item Variants", icon: "copy", group: "Menu & Dining", hidden: true, C: MenuItemsLive },
  { id: "modifier-groups", label: "Modifier Groups", icon: "sliders", group: "Menu & Dining", hidden: true, C: MenuItemsLive },
  { id: "combo-meal-deals", label: "Combos", icon: "gift", group: "Menu & Dining", hidden: true, C: MenuItemsLive },
  { id: "availability-stock-out", label: "Availability", icon: "eye", group: "Menu & Dining", hidden: true, C: MenuItemsLive },
  { id: "menu-scheduling", label: "Menu Scheduling", icon: "cal", group: "Menu & Dining", hidden: true, C: StoreOperationsAndHoursLive },
  { id: "menu-import-export", label: "Menu Catalog", icon: "upload", group: "Menu & Dining", hidden: true, C: MenuItemsLive },
  { id: "order-detail", label: "Order Detail", icon: "receipt", group: "Orders & POS", hidden: true, C: OrderInboxLive },
  { id: "order-timeline", label: "Order Timeline", icon: "activity", group: "Orders & POS", hidden: true, C: OrderInboxLive },
  { id: "manual-order-entry", label: "POS Order Entry", icon: "plus", group: "Orders & POS", hidden: true, C: PosOrdersAndDrawerLive },
  { id: "cancellation-refund", label: "Cancellation / Void", icon: "undo", group: "Orders & POS", hidden: true, C: OrderInboxLive },
  { id: "qr-code-management", label: "QR Codes", icon: "qr", group: "Menu & Dining", hidden: true, C: TablesAndQrLive },
  { id: "register-shift", label: "Register Shift", icon: "drawer", group: "Orders & POS", hidden: true, C: PosOrdersAndDrawerLive },
  { id: "cash-reconciliation", label: "Cash Reconciliation", icon: "cash", group: "Orders & POS", hidden: true, C: PosOrdersAndDrawerLive },
  { id: "kot-rules", label: "KDS Rules", icon: "flag", group: "Orders & POS", hidden: true, C: KdsStationConfigLive },
  { id: "recipes-bom", label: "Recipes / Stock", icon: "doc", group: "Inventory", hidden: true, C: InventoryLive },
  { id: "purchase-orders", label: "Purchase Orders", icon: "pkg", group: "Inventory", hidden: true, C: SuppliersLive },
  { id: "stock-adjustments", label: "Stock Adjustments", icon: "edit", group: "Inventory", hidden: true, C: InventoryLive },
  { id: "stock-transfers", label: "Stock Transfers", icon: "swap", group: "Inventory", hidden: true, C: InventoryLive },
  { id: "customer-segments", label: "Customer Segments", icon: "pie", group: "Customers & Growth", hidden: true, C: CustomersCrmLive },
  { id: "item-performance", label: "Item Performance", icon: "star", group: "Analytics & Team", hidden: true, C: SalesAnalyticsLive },
  { id: "roles-permissions", label: "Security & Access", icon: "shield", group: "Analytics & Team", hidden: true, C: MerchantSecurityLive },
];

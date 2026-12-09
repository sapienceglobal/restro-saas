/* Merchant onboarding — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/onboarding.js) by scripts/convert-app.mjs. */

import CreateAccount from "./screens/CreateAccount";
import VerifyEmailPhone from "./screens/VerifyEmailPhone";
import BusinessProfile from "./screens/BusinessProfile";
import LegalTaxDetails from "./screens/LegalTaxDetails";
import RestaurantCategory from "./screens/RestaurantCategory";
import ChooseSubscription from "./screens/ChooseSubscription";
import PaymentMethod from "./screens/PaymentMethod";
import TrialActivation from "./screens/TrialActivation";
import CreateFirstLocation from "./screens/CreateFirstLocation";
import OperatingHours from "./screens/OperatingHours";
import ServiceModes from "./screens/ServiceModes";
import DeliveryZones from "./screens/DeliveryZones";
import MenuImport from "./screens/MenuImport";
import MenuItemEditor from "./screens/MenuItemEditor";
import BrandingLogo from "./screens/BrandingLogo";
import DomainSubdomain from "./screens/DomainSubdomain";
import PaymentGatewaySetup from "./screens/PaymentGatewaySetup";
import GoLiveChecklist from "./screens/GoLiveChecklist";

export const APP = {
  slug: "onboarding",
  base: "/onboarding",
  kind: "site",
  theme: "",
  title: "Merchant onboarding",
  brand: "Sapience",
  brandSub: "",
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
  { id: "create-account", label: "Create account", icon: "user", group: "Account", C: CreateAccount },
  { id: "verify-email-phone", label: "Verify email / phone", icon: "mail", group: "Account", C: VerifyEmailPhone },
  { id: "business-profile", label: "Business profile", icon: "store", group: "Business", C: BusinessProfile },
  { id: "legal-tax-details", label: "Legal / tax details", icon: "doc", group: "Business", C: LegalTaxDetails },
  { id: "restaurant-category", label: "Restaurant category", icon: "utensils", group: "Business", C: RestaurantCategory },
  { id: "choose-subscription", label: "Choose subscription", icon: "layers", group: "Plan", C: ChooseSubscription },
  { id: "payment-method", label: "Payment method", icon: "card", group: "Plan", C: PaymentMethod },
  { id: "trial-activation", label: "Trial activation", icon: "zap", group: "Plan", C: TrialActivation },
  { id: "create-first-location", label: "Create first location", icon: "pin", group: "Location", C: CreateFirstLocation },
  { id: "operating-hours", label: "Operating hours", icon: "clock", group: "Location", C: OperatingHours },
  { id: "service-modes", label: "Service modes", icon: "layers", group: "Location", C: ServiceModes },
  { id: "delivery-zones", label: "Delivery zones", icon: "truck", group: "Location", C: DeliveryZones },
  { id: "menu-import", label: "Menu import", icon: "upload", group: "Menu", C: MenuImport },
  { id: "menu-item-editor", label: "Menu item editor", icon: "edit", group: "Menu", C: MenuItemEditor },
  { id: "branding-logo", label: "Branding & logo", icon: "palette", group: "Brand", C: BrandingLogo },
  { id: "domain-subdomain", label: "Domain / subdomain", icon: "globe", group: "Brand", C: DomainSubdomain },
  { id: "payment-gateway-setup", label: "Payment gateway setup", icon: "wallet", group: "Launch", C: PaymentGatewaySetup },
  { id: "go-live-checklist", label: "Go-live checklist", icon: "flag", group: "Launch", C: GoLiveChecklist },
];

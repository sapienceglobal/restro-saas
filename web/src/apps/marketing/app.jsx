/* Marketing website — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */

import Home from "./screens/Home";
import FeaturesOverview from "./screens/FeaturesOverview";
import OnlineOrdering from "./screens/OnlineOrdering";
import RestaurantWebsites from "./screens/RestaurantWebsites";
import PosSolution from "./screens/PosSolution";
import KitchenDisplay from "./screens/KitchenDisplay";
import QrOrdering from "./screens/QrOrdering";
import DeliveryManagement from "./screens/DeliveryManagement";
import Inventory from "./screens/Inventory";
import LoyaltyCrm from "./screens/LoyaltyCrm";
import MultiLocation from "./screens/MultiLocation";
import Integrations from "./screens/Integrations";
import ThemeGallery from "./screens/ThemeGallery";
import Pricing from "./screens/Pricing";
import PlanComparison from "./screens/PlanComparison";
import CaseStudies from "./screens/CaseStudies";
import ResourcesBlog from "./screens/ResourcesBlog";
import ContactSales from "./screens/ContactSales";
import BookDemo from "./screens/BookDemo";
import HelpFaq from "./screens/HelpFaq";

export const APP = {
  slug: "marketing",
  base: "/marketing",
  kind: "site",
  theme: "",
  title: "Marketing website",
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
  { id: "home", label: "Home", icon: "home", group: "", C: Home },
  { id: "features-overview", label: "Features overview", icon: "grid", group: "", C: FeaturesOverview },
  { id: "online-ordering", label: "Online ordering", icon: "bag", group: "", C: OnlineOrdering },
  { id: "restaurant-websites", label: "Restaurant websites", icon: "globe", group: "", C: RestaurantWebsites },
  { id: "pos-solution", label: "POS solution", icon: "monitor", group: "", C: PosSolution },
  { id: "kitchen-display", label: "Kitchen display", icon: "chef", group: "", C: KitchenDisplay },
  { id: "qr-ordering", label: "QR ordering", icon: "qr", group: "", C: QrOrdering },
  { id: "delivery-management", label: "Delivery management", icon: "truck", group: "", C: DeliveryManagement },
  { id: "inventory", label: "Inventory", icon: "box", group: "", C: Inventory },
  { id: "loyalty-crm", label: "Loyalty & CRM", icon: "award", group: "", C: LoyaltyCrm },
  { id: "multi-location", label: "Multi-location", icon: "layers", group: "", C: MultiLocation },
  { id: "integrations", label: "Integrations", icon: "plug", group: "", C: Integrations },
  { id: "theme-gallery", label: "Theme gallery", icon: "palette", group: "", C: ThemeGallery },
  { id: "pricing", label: "Pricing", icon: "tag", group: "", C: Pricing },
  { id: "plan-comparison", label: "Plan comparison", icon: "table", group: "", C: PlanComparison },
  { id: "case-studies", label: "Case studies", icon: "star", group: "", C: CaseStudies },
  { id: "resources-blog", label: "Resources / blog", icon: "book", group: "", C: ResourcesBlog },
  { id: "contact-sales", label: "Contact sales", icon: "mail", group: "", C: ContactSales },
  { id: "book-demo", label: "Book demo", icon: "cal", group: "", C: BookDemo },
  { id: "help-faq", label: "Help / FAQ", icon: "help", group: "", C: HelpFaq },
];

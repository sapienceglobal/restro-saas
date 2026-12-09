/* Customer app — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */

import SplashOnboarding from "./screens/SplashOnboarding";
import LocationPermission from "./screens/LocationPermission";
import SelectRestaurant from "./screens/SelectRestaurant";
import Home from "./screens/Home";
import MenuCategories from "./screens/MenuCategories";
import Search from "./screens/Search";
import ProductDetails from "./screens/ProductDetails";
import CustomizeItem from "./screens/CustomizeItem";
import Cart from "./screens/Cart";
import PromoCode from "./screens/PromoCode";
import LoginOtp from "./screens/LoginOtp";
import Addresses from "./screens/Addresses";
import DeliveryPickupSelector from "./screens/DeliveryPickupSelector";
import Checkout from "./screens/Checkout";
import Payment from "./screens/Payment";
import OrderSuccess from "./screens/OrderSuccess";
import LiveTracking from "./screens/LiveTracking";
import OrderHistory from "./screens/OrderHistory";
import OrderDetails from "./screens/OrderDetails";
import Reorder from "./screens/Reorder";
import Favorites from "./screens/Favorites";
import Loyalty from "./screens/Loyalty";
import Offers from "./screens/Offers";
import Notifications from "./screens/Notifications";
import Profile from "./screens/Profile";
import Support from "./screens/Support";

export const APP = {
  slug: "customer-app",
  base: "/customer-app",
  kind: "phone",
  theme: "",
  title: "Customer app",
  brand: "Customer app",
  brandSub: "White-label · 26 screens · orange & brown",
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
  { id: "splash-onboarding", label: "Splash / onboarding", icon: "dot", group: "Start", note: "Brand splash with hero photo and three entry points. Logo, colours, fonts and photos come from the restaurant theme.", C: SplashOnboarding },
  { id: "location-permission", label: "Location permission", icon: "dot", group: "Start", note: "Friendly pre-permission explainer before the OS prompt. Manual address keeps the flow working if location is denied.", C: LocationPermission },
  { id: "select-restaurant", label: "Select restaurant", icon: "dot", group: "Start", note: "Nearest open location pre-selected; closed locations allow scheduled orders.", C: SelectRestaurant },
  { id: "home", label: "Home", icon: "dot", group: "Browse", note: "Greeting, search + filters, hero carousel, round categories, offers, popular-near-you cards, order-again, signature list and reservation banner. Floating cart when items are added.", C: Home },
  { id: "menu-categories", label: "Menu categories", icon: "dot", group: "Browse", note: "Category rail, dietary filter chips and sort; Add swaps to a stepper in place; floating cart summarises the basket.", C: MenuCategories },
  { id: "search", label: "Search", icon: "dot", group: "Browse", note: "Recent & trending searches, popular tiles; results update live with dietary chips.", C: Search },
  { id: "product-details", label: "Product details", icon: "dot", group: "Browse", note: "Full-bleed photo, rating, quick facts, size choice, add-ons with photos and “you may also like”. Price updates live.", C: ProductDetails },
  { id: "customize-item", label: "Customize item", icon: "dot", group: "Browse", note: "Modifier groups with min/max rules; Add stays disabled until required groups are valid; price updates live.", C: CustomizeItem },
  { id: "cart", label: "Cart", icon: "dot", group: "Order", note: "Delivery/Pickup switch, address & ETA, lines with photos and steppers, upsell, coupon, bill details and sticky total bar.", C: Cart },
  { id: "promo-code", label: "Promo code", icon: "dot", group: "Order", note: "Bottom sheet over cart; invalid codes show the reason inline (expired, minimum order…).", C: PromoCode },
  { id: "login-otp", label: "Login / OTP", icon: "dot", group: "Order", note: "Passwordless phone OTP with auto-read on Android; Google & Apple sign-in; guest checkout always available.", C: LoginOtp },
  { id: "addresses", label: "Addresses", icon: "dot", group: "Order", note: "Saved addresses with labels; out-of-zone addresses are flagged before checkout.", C: Addresses },
  { id: "delivery-pickup-selector", label: "Delivery / pickup selector", icon: "dot", group: "Order", note: "Service mode and timing in one place; time slots respect kitchen capacity.", C: DeliveryPickupSelector },
  { id: "checkout", label: "Checkout", icon: "dot", group: "Order", note: "Single-page review; totals re-quoted server-side before payment; price changes flagged inline.", C: Checkout },
  { id: "payment", label: "Payment", icon: "dot", group: "Order", note: "Native wallet sheet first; cards via hosted fields. Paid only after verified provider callback.", C: Payment },
  { id: "order-success", label: "Order success", icon: "dot", group: "Track", note: "Celebration moment with order summary, points earned and a nudge to enable live updates.", C: OrderSuccess },
  { id: "live-tracking", label: "Live tracking", icon: "dot", group: "Track", note: "Realtime map via websocket with polling fallback; rider contact is masked; delivery PIN for handoff.", C: LiveTracking },
  { id: "order-history", label: "Order history", icon: "dot", group: "Track", note: "Active orders pinned with live status; past orders support reorder and rating in one tap.", C: OrderHistory },
  { id: "order-details", label: "Order details", icon: "dot", group: "Track", note: "Status timeline, items with photos, bill, rider and help/reorder actions.", C: OrderDetails },
  { id: "reorder", label: "Reorder", icon: "dot", group: "Track", note: "Availability & price changes are checked before adding to cart.", C: Reorder },
  { id: "favorites", label: "Favorites", icon: "dot", group: "Account", note: "Saved dishes sync across website and app.", C: Favorites },
  { id: "loyalty", label: "Loyalty", icon: "dot", group: "Account", note: "Tier card with progress, member QR for in-store, rewards to redeem and points history.", C: Loyalty },
  { id: "offers", label: "Offers", icon: "dot", group: "Account", note: "Promo entry, hero offer, copyable coupon cards and bank offers.", C: Offers },
  { id: "notifications", label: "Notifications", icon: "dot", group: "Account", note: "Order updates and offers grouped by day; preferences per channel in Account.", C: Notifications },
  { id: "profile", label: "Profile", icon: "dot", group: "Account", note: "Account hub with stats, quick tiles, settings and privacy controls (export & delete data).", C: Profile },
  { id: "support", label: "Support", icon: "dot", group: "Account", note: "Order-specific help first, then chat/call; refunds follow the restaurant’s policy.", C: Support },
];

/* Storefront page registry — order and ids match the original design screens. */
import { Homepage, OrderOnline } from "./home";
import { LocationSelection, CategoryListing, SearchResults, ItemDetails, ModifierSelection, ComboBuilder, Cart } from "./menu";
import { SignIn, SignUp, OtpVerification, GuestCheckout, DeliveryAddress, DeliveryInstructions, PickupScheduling, DineIn, CheckoutReview, TipSelection, PaymentSelection, PaymentResult, OrderConfirmation, LiveTracking } from "./checkout";
import { OrderHistory, OrderDetails, Reorder, Favorites, Rewards, Profile, Help } from "./account";
import { ContactUs, AboutUs } from "./info";
import { BookATable, ReservationConfirmed } from "./booking";
import { Catering, QuoteRequested } from "./catering";

export const PAGES = [
  { id: "homepage", label: "Homepage", icon: "home", C: Homepage },
  { id: "location-selection", label: "Location selection", icon: "pin", C: LocationSelection },
  { id: "menu-landing", label: "Order online", icon: "book", C: OrderOnline },
  { id: "category-listing", label: "Category listing", icon: "grid", C: CategoryListing },
  { id: "search-results", label: "Search results", icon: "search", C: SearchResults },
  { id: "item-details", label: "Item details", icon: "eye", C: ItemDetails },
  { id: "modifier-selection", label: "Modifier selection", icon: "sliders", C: ModifierSelection },
  { id: "combo-builder", label: "Combo builder", icon: "gift", C: ComboBuilder },
  { id: "cart", label: "Cart", icon: "cart", C: Cart },
  { id: "sign-in", label: "Sign in", icon: "user", C: SignIn },
  { id: "sign-up", label: "Sign up", icon: "plus", C: SignUp },
  { id: "otp-verification", label: "OTP verification", icon: "lock", C: OtpVerification },
  { id: "guest-checkout", label: "Guest checkout", icon: "user", C: GuestCheckout },
  { id: "delivery-address", label: "Delivery address", icon: "pin", C: DeliveryAddress },
  { id: "delivery-instructions", label: "Delivery instructions", icon: "msg", C: DeliveryInstructions },
  { id: "pickup-scheduling", label: "Pickup scheduling", icon: "clock", C: PickupScheduling },
  { id: "dine-in-qr-session", label: "Dine-in QR session", icon: "qr", C: DineIn },
  { id: "checkout", label: "Checkout", icon: "bag", C: CheckoutReview },
  { id: "tip-selection", label: "Tip selection", icon: "heart", C: TipSelection },
  { id: "payment-selection", label: "Payment selection", icon: "card", C: PaymentSelection },
  { id: "payment-result", label: "Payment result", icon: "alert", C: PaymentResult },
  { id: "order-confirmation", label: "Order confirmation", icon: "checkc", C: OrderConfirmation },
  { id: "live-order-tracking", label: "Live order tracking", icon: "nav", C: LiveTracking },
  { id: "order-history", label: "Order history", icon: "receipt", C: OrderHistory },
  { id: "order-details", label: "Order details", icon: "doc", C: OrderDetails },
  { id: "reorder", label: "Reorder", icon: "refresh", C: Reorder },
  { id: "favorites", label: "Favorites", icon: "heart", C: Favorites },
  { id: "rewards-wallet", label: "Rewards / wallet", icon: "award", C: Rewards },
  { id: "profile-addresses", label: "Profile & addresses", icon: "user", C: Profile },
  { id: "help-feedback", label: "Help / feedback", icon: "help", C: Help },
  { id: "contact-us", label: "Contact us", icon: "mail", C: ContactUs },
  { id: "about-us", label: "About us", icon: "users", C: AboutUs },
  { id: "book-a-table", label: "Book a table", icon: "cal", C: BookATable },
  { id: "reservation-confirmed", label: "Reservation confirmed", icon: "checkc", C: ReservationConfirmed },
  { id: "catering", label: "Catering", icon: "chef", C: Catering },
  { id: "quote-requested", label: "Quote requested", icon: "send", C: QuoteRequested },
];

export const getPage = (id) => PAGES.find((p) => p.id === id) || null;

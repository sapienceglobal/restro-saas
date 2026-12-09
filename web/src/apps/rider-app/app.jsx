/* Rider app — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */

import RiderLogin from "./screens/RiderLogin";
import RiderAvailability from "./screens/RiderAvailability";
import AssignedDeliveries from "./screens/AssignedDeliveries";
import PickupVerification from "./screens/PickupVerification";
import RouteHandoff from "./screens/RouteHandoff";
import DeliveryProof from "./screens/DeliveryProof";
import FailedDelivery from "./screens/FailedDelivery";
import RiderEarnings from "./screens/RiderEarnings";
import RiderNotifications from "./screens/RiderNotifications";
import RiderSupport from "./screens/RiderSupport";

export const APP = {
  slug: "rider-app",
  base: "/rider-app",
  kind: "phone",
  theme: "mx mx-rider",
  title: "Rider app",
  brand: "Sapience Rider",
  brandSub: "Delivery rider · 10 screens",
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
  { id: "rider-login", label: "Rider login", icon: "dot", group: "", note: "Phone + OTP. Rider must accept location tracking while on shift (disclosed).", C: RiderLogin },
  { id: "rider-availability", label: "Rider availability", icon: "dot", group: "", note: "Big go-online toggle. Shift summary and vehicle check. Break pauses new assignments.", C: RiderAvailability },
  { id: "assigned-deliveries", label: "Assigned deliveries", icon: "dot", group: "", note: "Active trip first, then queued. New offer shows a 30-second accept countdown.", C: AssignedDeliveries },
  { id: "pickup-verification", label: "Pickup verification", icon: "dot", group: "", note: "Rider confirms bag count and scans order QR / enters pickup code at counter.", C: PickupVerification },
  { id: "route-handoff", label: "Route handoff", icon: "dot", group: "", note: "Hands off navigation to Google Maps / Apple Maps / Waze. Customer contact via masked number.", C: RouteHandoff },
  { id: "delivery-proof", label: "Delivery proof", icon: "dot", group: "", note: "Proof per tenant policy: photo, customer PIN, or signature. Photo is geotagged & timestamped.", C: DeliveryProof },
  { id: "failed-delivery", label: "Failed delivery", icon: "dot", group: "", note: "Exception flow: reason, evidence, and next step (return to store / retry / leave with neighbour). Store & customer notified.", C: FailedDelivery },
  { id: "rider-earnings", label: "Rider earnings", icon: "dot", group: "", note: "Per-trip breakdown (base + distance + tips). Payouts via store payroll or instant cash-out if enabled.", C: RiderEarnings },
  { id: "rider-notifications", label: "Rider notifications", icon: "dot", group: "", note: "Assignments, schedule changes and store messages.", C: RiderNotifications },
  { id: "rider-support", label: "Rider support", icon: "dot", group: "", note: "Emergency button always visible. Accident/incident reports go to the store manager & platform safety team.", C: RiderSupport },
];

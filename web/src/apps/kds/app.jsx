/* Kitchen Display — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/kds.js) by scripts/convert-app.mjs. */

import KdsBoardLive from "./overrides/KdsBoardLive";
import KdsStationConfigLive from "./overrides/KdsStationConfigLive";

export const APP = {
  slug: "kds",
  base: "/kds",
  kind: "device",
  theme: "t-dark",
  title: "Kitchen Display",
  brand: "Sapience KDS",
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
  { id: "kds-station-queue", label: "KDS station queue", icon: "grid", group: "", C: KdsBoardLive },
  { id: "kds-ticket-details", label: "KDS ticket details", icon: "receipt", group: "", C: KdsBoardLive },
  { id: "kds-item-bump", label: "KDS item bump", icon: "check", group: "", C: KdsBoardLive },
  { id: "kds-priority-timer", label: "KDS priority / timer", icon: "timer", group: "", C: KdsBoardLive },
  { id: "kds-station-configuration", label: "KDS station configuration", icon: "gear", group: "", C: KdsStationConfigLive },
];

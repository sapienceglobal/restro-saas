/* POS — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */

import PosLoginLive from "./overrides/PosLoginLive";
import PosOrderBuilderLive from "./overrides/PosOrderBuilderLive";
import PosOrdersAndDrawerLive from "./overrides/PosOrdersAndDrawerLive";

export const APP = {
  slug: "pos",
  base: "/pos",
  kind: "device",
  theme: "",
  title: "POS",
  brand: "Sapience POS",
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
  { id: "pos-login", label: "POS login", icon: "lock", group: "", C: PosLoginLive },
  { id: "open-register", label: "Open register", icon: "drawer", group: "", C: PosLoginLive },
  { id: "pos-order-builder", label: "POS order builder", icon: "bag", group: "", C: PosOrderBuilderLive },
  { id: "pos-modifier-editor", label: "POS modifier editor", icon: "sliders", group: "", C: PosOrderBuilderLive },
  { id: "pos-discounts", label: "POS discounts", icon: "percent", group: "", C: PosOrderBuilderLive },
  { id: "split-payment", label: "Split payment", icon: "split", group: "", C: PosOrderBuilderLive },
  { id: "receipt-invoice", label: "Receipt / invoice", icon: "receipt", group: "", C: PosOrdersAndDrawerLive },
  { id: "refund-void", label: "Refund / void", icon: "undo", group: "", C: PosOrdersAndDrawerLive },
  { id: "cash-drawer-close", label: "Cash drawer close", icon: "cash", group: "", C: PosOrdersAndDrawerLive },
];

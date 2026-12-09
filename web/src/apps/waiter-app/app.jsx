/* Waiter app — app shell config and screen registry
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */

import WaiterLogin from "./screens/WaiterLogin";
import TableMap from "./screens/TableMap";
import TableOrder from "./screens/TableOrder";
import CourseFiring from "./screens/CourseFiring";
import TransferMergeTable from "./screens/TransferMergeTable";
import SplitBill from "./screens/SplitBill";
import TablePayment from "./screens/TablePayment";

export const APP = {
  slug: "waiter-app",
  base: "/waiter-app",
  kind: "phone",
  theme: "mx mx-waiter",
  title: "Waiter app",
  brand: "Sapience Waiter",
  brandSub: "Table service · 7 screens",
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
  { id: "waiter-login", label: "Waiter login", icon: "dot", group: "", note: "Shared device: tap avatar then 4-digit PIN. Clock-in starts the shift and assigns a section.", C: WaiterLogin },
  { id: "table-map", label: "Table map", icon: "dot", group: "", note: "Live floor status synced with POS and QR sessions. Long-press a table for transfer/merge.", C: TableMap },
  { id: "table-order", label: "Table order", icon: "dot", group: "", note: "Add items per seat & course. New items are held until “Send”; sent items show kitchen status.", C: TableOrder },
  { id: "course-firing", label: "Course firing", icon: "dot", group: "", note: "Held courses fire to kitchen on demand; KDS shows fired time.", C: CourseFiring },
  { id: "transfer-merge-table", label: "Transfer / merge table", icon: "dot", group: "", note: "Move a check to another table or server, or merge checks — totals and seat numbers are preserved.", C: TransferMergeTable },
  { id: "split-bill", label: "Split bill", icon: "dot", group: "", note: "Split evenly, by seat or drag items between checks. Each check can be paid separately.", C: SplitBill },
  { id: "table-payment", label: "Table payment", icon: "dot", group: "", note: "Tap-to-pay on phone (card terminal) or show QR for guest to pay. Tip prompt shown to guest.", C: TablePayment },
];

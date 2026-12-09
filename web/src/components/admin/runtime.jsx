"use client";
/* Client behaviours used by the converted admin screens.
   - Act: navigation, toasts, drawers/modals, class toggles on any element
   - Choice: single/multi selection inside a group (segmented buttons, tabs, chips, option cards, swatches)
   - TableX: row selection with the bulk-action bar
   - Fav: favourite (heart) toggle */
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { useOverlay, useToast } from "@/components/ui/interactive";

const INTERACTIVE = "input,select,textarea,label,.qty,.fav";

export function Act({ as: El = "div", go, toast, toastIcon, overlay, close, toggle, closest, addClass, removeClass, children, onClick, ...rest }) {
  const router = useRouter();
  const push = useToast();
  const ov = useOverlay();
  const handle = (e) => {
    onClick?.(e);
    if (toggle) e.currentTarget.classList.toggle(toggle);
    // e.g. open/close the phone app's side menu: closest=".ps" addClass="dopen"
    if (closest) {
      const t = e.currentTarget.closest(closest);
      if (addClass) t?.classList.add(addClass);
      if (removeClass) t?.classList.remove(removeClass);
    }
    if (toast) push(toast, toastIcon || "checkc");
    if (overlay) { ov.open(overlay); return; }
    if (go) {
      // Clicks on form controls inside a clickable row/card don't navigate.
      const inner = e.target.closest(INTERACTIVE);
      if (inner && inner !== e.currentTarget && e.currentTarget.contains(inner)) return;
      if (close) ov.close();
      router.push(go);
      return;
    }
    if (close) ov.close();
  };
  const keyboard = El !== "button" && El !== "a" && El !== "tr" && El !== "label";
  return (
    <El
      {...rest}
      onClick={handle}
      {...(keyboard && (go || overlay) ? { role: rest.role || "button", tabIndex: 0, onKeyDown: (e) => e.key === "Enter" && handle(e) } : {})}
      style={go || overlay || closest ? { cursor: "pointer", ...rest.style } : rest.style}
    >
      {children}
    </El>
  );
}

/** Selection group. `item` is a selector for the selectable children (relative to the group). */
export function Choice({ as: El = "div", item = ":scope>button", multi = false, children, ...rest }) {
  const ref = useRef(null);
  const onClick = (e) => {
    const root = ref.current;
    const hit = [...root.querySelectorAll(item)].find((x) => x.contains(e.target));
    if (!hit) return;
    if (multi) hit.classList.toggle("on");
    else root.querySelectorAll(item).forEach((x) => x.classList.toggle("on", x === hit));
  };
  return <El ref={ref} {...rest} onClick={onClick}>{children}</El>;
}

/** Table with row checkboxes: keeps the selected count and shows the bulk-action bar. */
export function TableX({ children, className = "tblx", ...rest }) {
  const ref = useRef(null);
  const onChange = (e) => {
    const root = ref.current;
    if (e.target.matches("[data-check-all]")) root.querySelectorAll("[data-row]").forEach((c) => { c.checked = e.target.checked; });
    if (!e.target.matches("[data-check-all],[data-row]")) return;
    const n = root.querySelectorAll("[data-row]:checked").length;
    const count = root.querySelector("[data-count]");
    if (count) count.textContent = n;
    root.querySelector(".bulk")?.classList.toggle("show", n > 0);
  };
  return <div ref={ref} className={className} {...rest} onChange={onChange}>{children}</div>;
}

/** Card filter: chips with data-filter="<cat>|all|dark" show matching `.tc-card` (data-cat / data-dark) and update `.tg-count`. */
export function FilterGroup({ children, className = "", ...rest }) {
  const ref = useRef(null);
  const onClick = (e) => {
    const chip = e.target.closest("[data-filter]");
    if (!chip || !ref.current.contains(chip)) return;
    const k = chip.dataset.filter;
    ref.current.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("on", b === chip));
    let n = 0;
    ref.current.querySelectorAll(".tc-card").forEach((x) => {
      const ok = k === "all" || x.dataset.cat === k || (k === "dark" && x.dataset.dark === "1");
      x.style.display = ok ? "" : "none";
      if (ok) n++;
    });
    const count = ref.current.querySelector(".tg-count");
    if (count) count.textContent = `${n} theme${n === 1 ? "" : "s"}`;
  };
  return <div ref={ref} className={className} {...rest} onClick={onClick}>{children}</div>;
}

export function Fav({ on = false, className = "fav", size = 17, ...rest }) {
  const [v, setV] = useState(on);
  return (
    <button type="button" aria-pressed={v} aria-label="Favourite" {...rest} className={`${className} ${v ? "on" : ""}`.trim()} onClick={(e) => { e.stopPropagation(); setV(!v); }}>
      <Icon name={v ? "heartf" : "heart"} size={size} />
    </button>
  );
}

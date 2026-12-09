"use client";
/* Interactive design-system controls: segmented buttons, chips, option cards,
   quantity steppers and toast messages. */
import { Children, createContext, useCallback, useContext, useEffect, useState } from "react";
import Icon from "./Icon";

const cx = (...a) => a.filter(Boolean).join(" ");

export function Seg({ options, active = 0, className = "", full = false }) {
  const [on, setOn] = useState(active);
  return (
    <div className={cx("seg", full && "seg-block", className)} role="tablist">
      {options.map((o, i) => (
        <button type="button" key={o} role="tab" aria-selected={i === on} className={i === on ? "on" : ""} onClick={() => setOn(i)}>{o}</button>
      ))}
    </div>
  );
}

/** Chips: single-select by default, multi-select with `multi`. `active` is an index or array of indexes. */
export function Chips({ options, active = 0, multi = false, className = "" }) {
  const [on, setOn] = useState(() => new Set(Array.isArray(active) ? active : [active]));
  const toggle = (i) =>
    setOn((prev) => {
      if (!multi) return new Set([i]);
      const n = new Set(prev);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  return (
    <div className={cx("chips", className)}>
      {options.map((o, i) => (
        <button type="button" key={o} className={cx("chip", on.has(i) && "on")} aria-pressed={on.has(i)} onClick={() => toggle(i)}>{o}</button>
      ))}
    </div>
  );
}

/** Option cards (single select). Each child becomes one selectable card. */
export function Opts({ active = 0, className = "", optClass = "", optStyle, children }) {
  const [on, setOn] = useState(active);
  return (
    <div className={cx("opts", className)}>
      {Children.toArray(children).map((child, i) => (
        <div key={i} role="button" tabIndex={0} aria-pressed={i === on} className={cx("opt", optClass, i === on && "on")} style={optStyle} onClick={() => setOn(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setOn(i)}>
          {child}
        </div>
      ))}
    </div>
  );
}

export function Qty({ n = 1, className = "" }) {
  const [q, setQ] = useState(n);
  return (
    <div className={cx("qty", className)}>
      <button type="button" aria-label="Decrease" onClick={() => setQ((v) => Math.max(0, v - 1))}><Icon name="minus" size={15} /></button>
      <span>{q}</span>
      <button type="button" aria-label="Increase" onClick={() => setQ((v) => v + 1)}><Icon name="plus" size={15} /></button>
    </div>
  );
}

/* ---------- Toasts, drawers and modals (one overlay root, #ovl) ---------- */
const ToastCtx = createContext(() => {});
const OverlayCtx = createContext({ open: () => {}, close: () => {} });
export function ToastProvider({ children }) {
  const [list, setList] = useState([]);
  const [ov, setOv] = useState(null); // { kind: "drawer" | "modal", title, body, foot }
  const push = useCallback((msg, icon = "checkc") => {
    const id = Math.random();
    setList((l) => [...l, { id, msg, icon }]);
    setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), 2800);
  }, []);
  const close = useCallback(() => setOv(null), []);
  const open = useCallback((o) => setOv(o), []);
  useEffect(() => {
    if (!ov) return;
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ov, close]);
  const panel = (o) => (
    <>
      <div className="dr-h"><h3>{o.title}</h3><button type="button" className="ibtn" aria-label="Close" onClick={close}><Icon name="x" size={18} /></button></div>
      <div className="dr-b" style={o.kind === "modal" ? { paddingTop: 8 } : undefined}>{o.body}</div>
      {o.foot && <div className="dr-f">{o.foot}</div>}
    </>
  );
  return (
    <ToastCtx.Provider value={push}>
      <OverlayCtx.Provider value={{ open, close }}>
        {children}
        <div id="ovl">
          <div className={cx("scrim", ov && "show")} onClick={close} />
          <aside className={cx("drawer", ov?.kind === "drawer" && "show")} role="dialog" aria-modal="true" aria-hidden={ov?.kind !== "drawer"}>{ov?.kind === "drawer" && panel(ov)}</aside>
          <div className={cx("modal", ov?.kind === "modal" && "show")} role="dialog" aria-modal="true" aria-hidden={ov?.kind !== "modal"}>{ov?.kind === "modal" && panel(ov)}</div>
          <div className="toasts" aria-live="polite">{list.map((t) => <div key={t.id} className="toast"><Icon name={t.icon} size={18} /><span>{t.msg}</span></div>)}</div>
        </div>
      </OverlayCtx.Provider>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);
export const useOverlay = () => useContext(OverlayCtx);

/** Any element that shows a toast when clicked. */
export function ToastOn({ as: El = "button", toast, children, onClick, ...rest }) {
  const push = useToast();
  return (
    <El type={El === "button" ? "button" : undefined} {...rest} onClick={(e) => { onClick?.(e); push(toast); }}>
      {children}
    </El>
  );
}

/** A form that shows a toast instead of submitting (design prototype). */
export function ToastForm({ toast, children, ...rest }) {
  const push = useToast();
  return <form {...rest} onSubmit={(e) => { e.preventDefault(); push(toast); }}>{children}</form>;
}

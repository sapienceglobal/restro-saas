import { THEMES } from "./themes-data";

export { THEMES };
export const DEFAULT_THEME = "masala";

export const getTheme = (id) => THEMES.find((t) => t.id === id) || null;

/** Photo path for a theme image key ("hero", "d1"…"d8"). */
export const timg = (t, k) => `/img/themes/${t.img}/${k}.jpg`;

/** CSS variables for a theme — the `t-*` Tailwind colours and fonts read these. */
export function themeVars(t) {
  const c = t.c;
  return {
    "--t-fs": t.fs,
    "--t-hl": t.hl || c.acc,
    "--t-bg": c.bg,
    "--t-surface": c.surface,
    "--t-soft": c.soft,
    "--t-ink": c.ink,
    "--t-ink2": c.ink2,
    "--t-muted": c.muted,
    "--t-line": c.line,
    "--t-pri": c.pri,
    "--t-pri-ink": c.priInk,
    "--t-acc": c.acc,
    "--t-acc-ink": c.accInk,
    "--t-dark": c.dark,
    "--t-r": `${t.r}px`,
    "--t-rs": `${Math.min(t.r, 12)}px`,
    "--t-fd": t.fd,
    "--t-fdw": t.fdw,
    "--t-fb": t.fb,
  };
}

/** Wrapper classes: theme id, button shape, header style, uppercase, dark mode and design skin. */
export const themeClass = (t) =>
  ["tw", `tw-${t.id}`, `b-${t.btn}`, `nav-${t.nav}`, t.up && "up", t.dark && "is-dark", t.sk && `nx ${t.sk}`].filter(Boolean).join(" ");

export const money = (n, d = 2) =>
  (n < 0 ? "-" : "") + "$" + Math.abs(Number(n)).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const num = (n) => Number(n).toLocaleString("en-US");

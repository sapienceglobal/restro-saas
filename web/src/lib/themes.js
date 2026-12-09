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

const THEME_CATEGORY_MAP = {
  masala: "casual",
  trattoria: "casual",
  dragon: "casual",
  siam: "casual",
  aegean: "casual",
  cedar: "casual",
  pho: "casual",
  tapas: "casual",
  riad: "casual",
  habesha: "casual",
  himalaya: "casual",
  kiku: "fine",
  noir: "fine",
  harbor: "fine",
  lima: "fine",
  verde: "quick",
  taqueria: "quick",
  stack: "quick",
  sunny: "quick",
  forno: "quick",
  aloha: "quick",
  delancey: "quick",
  petit: "cafe",
  scoop: "cafe",
  smoke: "grill",
  seoul: "grill",
  primecut: "grill",
  anatolia: "grill",
  island: "grill",
  chengdu: "grill",
};

const DARK_THEME_IDS = new Set(["kiku", "smoke", "noir", "seoul", "primecut", "chengdu"]);

export function getThemeCategory(t) {
  return THEME_CATEGORY_MAP[t?.id] || "casual";
}

export function isDarkTheme(t) {
  return DARK_THEME_IDS.has(t?.id) || Boolean(t?.dark);
}

export function getThemeFontLabel(t) {
  const firstFont = (s = "") => String(s).split(",")[0].replace(/['"]/g, "").trim();
  const h = firstFont(t?.fd);
  const b = firstFont(t?.fb);
  return h && b && h !== b ? `${h} · ${b}` : h || b || "Fraunces · Inter";
}

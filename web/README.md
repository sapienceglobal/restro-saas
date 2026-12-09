# Sapience RestaurantCloud — Next.js + Tailwind

React (JSX) conversion of the Sapience RestaurantCloud UI designs (the HTML/CSS/JS prototypes in the parent folder).

**Status**

| App | Route | Screens | How it was converted |
|---|---|---|---|
| Restaurant website | `/storefront/[theme]/[page]` | 36 pages × 30 themes | Hand-written components (`src/components/storefront`) |
| Merchant Admin | `/merchant-admin/[screen]` | 46 | Converter + hand-written Store theme editor |
| Platform Super Admin | `/super-admin/[screen]` | 35 | Converter |
| Support & Partner portal | `/support-partner/[screen]` | 15 | Converter |
| Customer app | `/customer-app/[screen]` | 26 | Converter (phone stage) |
| Merchant app | `/merchant-app/[screen]` | 18 | Converter (phone stage) |
| Waiter app | `/waiter-app/[screen]` | 7 | Converter (phone stage) |
| Rider app | `/rider-app/[screen]` | 10 | Converter (phone stage) |

Phone apps also have `/<app>/overview` (all screens as mini phones). Their layout is `components/phone/*`: the device stage with the screen list, phone frame and preview-state panel. Route files come from `node scripts/make-phone-routes.mjs <app…>`.

The phone screens are web (React DOM) mock-ups of the native apps; building the real iOS/Android apps (e.g. React Native) would reuse their structure and styles, not the files as-is.

| Marketing website | `/marketing/[screen]` | 20 | Converter (site frame per page) |
| Merchant onboarding | `/onboarding/[screen]` | 18 | Converter (wizard frame per step) |
| POS | `/pos/[screen]` | 9 | Converter (device) |
| Kitchen display (KDS) | `/kds/[screen]` | 5 | Converter (device, dark) |

All 12 apps are converted. Website and device apps use `components/app/ScreenApp.jsx`; their route files come from `node scripts/make-screen-routes.mjs <app…>`. In the marketing and onboarding screens, the site header/footer (or wizard rail) is part of each generated page because it differs per page; extract a shared `<SiteFrame>` component when you start editing them by hand.

## Run it

Requires Node.js 20.9+ (installed: v26 LTS).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (pre-renders all 1,080 theme × page combinations)
npm run start
```

On Windows PowerShell with script execution disabled, use `npm.cmd` instead of `npm`.

## Routes

| Route | What it is |
|---|---|
| `/` | Design hub: apps and the 30 themes |
| `/storefront` | Redirects to `/storefront/masala/homepage` |
| `/storefront/[theme]/[page]` | A restaurant website page in a theme, e.g. `/storefront/riad/book-a-table` |

A floating **design toolbar** (bottom of the screen) switches theme and page, steps through pages (← / → keys) and previews desktop / tablet / phone widths. Press **D** to hide it.

## Project structure

```
src/
  app/
    layout.js                     Root layout, Google Fonts for all themes
    globals.css                   Tailwind entry: tokens, tab:/mob: variants, imports the component CSS
    page.js                       Design hub
    storefront/
      layout.js                   Design viewport (.vp) + toasts + design toolbar
      [theme]/[page]/page.js      Static params for every theme × page
  components/
    ui/                           Design-system components (Btn, Card, Field, Inp, Sel, Kv, Alert, Steps, MapSvg…)
      interactive.jsx             Client components: Seg, Chips, Opts, Qty, toasts
    storefront/
      Frame.jsx                   Website header, footer, chat button, phone bottom bar
      kit.jsx                     Theme photo (P), headings, menu cards, category rails, order summary, page headers
      Go.jsx                      Link to another page in the current theme
      DevBar.jsx                  Design toolbar
      pages/                      The 36 pages, grouped by area (home, menu, checkout, account, info, booking, catering)
  lib/
    themes.js                     Theme helpers: getTheme, timg, themeVars, themeClass, money
    themes-data.js                30 themes (generated)
    icons-data.js                 124 icons (generated)
  styles/
    legacy-core.css               Design-system component styles (ported)
    legacy-themes.css             Theme layer + storefront component styles (ported)
public/img/                       Theme photos and catalog screenshots
scripts/                          One-off converters from the legacy files
```

## Styling conventions

- **Tailwind for layout and spacing** in JSX: `flex items-center gap-2`, `grid grid-cols-3 gap-4`, `mt-4`, `text-sm2`…
- **Responsive variants follow the design's container**, not the window: the page sits in `.vp` (a CSS size container named `app`).
  - `tab:` → container ≤ 1199px, `mob:` → container ≤ 767px. Example: `grid-cols-3 tab:grid-cols-2 mob:grid-cols-1`.
- **Theme colours are Tailwind tokens** backed by CSS variables, so they change per theme: `bg-t-pri`, `text-t-ink2`, `border-t-line`, `font-display`, `rounded-t`…
- **Component classes** (`card`, `btn`, `ll-hero`, `rv-slot`, theme skins `nx hd-* he-*`…) come from `src/styles/*.css`, loaded in Tailwind's `components` layer, so utilities can override them.
- Tailwind's preflight reset is intentionally not loaded; the design system provides its own base styles, which keeps every screen identical to the designs.
- Type-scale helpers: `text-xs2` (11.5px), `text-sm2` (12.5px), `text-md2` (15px), `font-b` (650).

## Themes

Each theme in `themes-data.js` has brand, cuisine, colours (`c`), fonts (`fd`, `fb`, script `fs`), radius, button shape and — for themes 11–30 — a design skin (`sk`: header, hero, hero edge, card, category and footer style). `themeVars(t)` turns a theme into CSS variables and `themeClass(t)` into wrapper classes.

To add a theme: add an entry to `themes-data.js` (or to the legacy `assets/js/themes.js` and re-run `node scripts/extract-legacy.mjs`), put its photos in `public/img/themes/<img>/` (`hero.jpg`, `d1.jpg`…`d8.jpg`).

## Admin panels

Each admin app lives in `src/apps/<app>/`:

- `app.jsx` — shell config (brand, logo, location/environment switcher, sidebar footer, topbar) and the screen registry (`SCREENS`: id, label, icon, sidebar group, component).
- `screens/*.jsx` — one component per screen, generated from the HTML design.
- `overrides/*.jsx` — hand-written screens that replace a generated one (e.g. the interactive Store theme editor).

Shared pieces: `components/admin/AdminShell.jsx` (sidebar with quick search, topbar, mobile menu), `components/admin/runtime.jsx` (`Act` for navigation / toasts / drawers / modals, `Choice` for segmented buttons, tabs, chips and option cards, `TableX` for row selection, `Fav`), and `components/design/*` (design toolbar with Default / Loading / Empty / Error / Offline / Denied previews).

### Regenerating from the HTML designs

The admin screens were produced by `scripts/convert-app.mjs`, which runs the original screen code from `../assets/js/screens/<app>.js`, parses the HTML each screen renders and writes JSX (helper classes → Tailwind, icons → `<Icon>`, `data-go` / `data-toast` / `data-drawer` → `<Act>`, drawer content pre-rendered). After the first conversion the generated files are ordinary source — edit them directly. Re-running the converter overwrites `screens/` (not `overrides/`):

```bash
node scripts/convert-app.mjs merchant-admin
```

The sample data shown in tables and charts is static in the generated JSX; connect real data per screen as the backend is built.

## Adding a page

1. Write a component `({ t }) => …` in `src/components/storefront/pages/` (use `Page`, `P`, `Td`, `Go` from `kit.jsx` / `Go.jsx`).
2. Register it in `pages/index.js` with an `id`, `label` and `icon`.

Server components by default; only interactive widgets are client components (`"use client"`). Don't pass functions from a page to a client component — pass rendered children instead (see `Opts`).

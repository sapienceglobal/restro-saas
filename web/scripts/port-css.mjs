// One-off: copy the legacy stylesheets into src/styles, dropping the old helper
// utilities (flex/g8/mt12/grid c2…) — those are now Tailwind classes in the JSX.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..', '..');
const dst = path.resolve(import.meta.dirname, '..', 'src', 'styles');
fs.mkdirSync(dst, { recursive: true });

let core = fs.readFileSync(path.join(root, 'assets/css/sapience.css'), 'utf8');
const a = core.indexOf('/* ---------- Utilities ---------- */');
const b = core.indexOf('/* ---------- Buttons ---------- */');
if (a < 0 || b < 0) throw new Error('utility section markers not found');
// Keep the component-like rules from the old helper section; layout helpers are Tailwind now.
const KEEP = `/* Layout helpers (flex, gaps, margins, text sizes, grid columns) are Tailwind classes in JSX.
   These component rules from the old helper section are kept: */
.ic{flex:none;display:inline-block;vertical-align:middle}
.trunc{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ok-t{color:var(--ok)}.bad-t{color:var(--bad)}.warn-t{color:var(--warn)}.pri-t{color:var(--pri-700)}
.tnum{font-variant-numeric:tabular-nums}
.hide{display:none!important}
.dvd{height:1px;background:var(--line);margin:14px 0}
.vdvd{width:1px;align-self:stretch;background:var(--line)}
.dot{width:8px;height:8px;border-radius:50%;display:inline-block;background:currentColor;flex:none}
.sq{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none;background:var(--pri-50);color:var(--pri-700)}
.sq.lg{width:48px;height:48px;border-radius:14px}
.sq.ok{background:var(--ok-50);color:var(--ok)}.sq.warn{background:var(--warn-50);color:var(--warn)}.sq.bad{background:var(--bad-50);color:var(--bad)}.sq.info{background:var(--info-50);color:var(--info)}.sq.vio{background:var(--vio-50);color:var(--vio)}.sq.n{background:var(--sunken);color:var(--ink-2)}
.kbd{font-family:var(--mono);font-size:11px;border:1px solid var(--line-2);border-bottom-width:2px;border-radius:5px;padding:0 5px;background:var(--surface);color:var(--ink-2)}
.scroll-x{overflow-x:auto;scrollbar-width:none}.scroll-x::-webkit-scrollbar{display:none}
.kpis{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}
.grid.auto{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
.grid.auto-s{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}
@container app (max-width:767px){.hide-m{display:none!important}}
@container app (min-width:768px){.only-m{display:none!important}}
`;
core = core.slice(0, a) + KEEP + '\n' + core.slice(b);
// Avoid clashing with Tailwind's \`block\` utility.
core = core.replace('.btn.block{', '.btn.btn-block{').replace('.seg.block{', '.seg.seg-block{').replace('.seg.block button{', '.seg.seg-block button{');
// Asset paths: legacy pages lived next to /assets; the app serves them from /img.
core = core.replace(/url\((['"]?)assets\/img\//g, 'url($1/img/');

let themes = fs.readFileSync(path.join(root, 'assets/css/themes.css'), 'utf8');
themes = themes.replace(/url\((['"]?)assets\/img\//g, 'url($1/img/');

fs.writeFileSync(path.join(dst, 'legacy-core.css'), `/* Ported from assets/css/sapience.css — design system components (buttons, cards, forms, …). */\n${core}`);
fs.writeFileSync(path.join(dst, 'legacy-themes.css'), `/* Ported from assets/css/themes.css — restaurant theme layer, storefront and app components. */\n${themes}`);
console.log('core', core.length, 'themes', themes.length);

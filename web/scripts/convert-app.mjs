// Converts a legacy sidebar app (assets/js/screens/<file>.js) into Next.js JSX screens.
//   node scripts/convert-app.mjs super-admin
// Runs the original screen code, parses each screen's HTML and writes:
//   src/apps/<slug>/screens/<Screen>.jsx   one component per screen (Tailwind classes, <Icon>, <Act>…)
//   src/apps/<slug>/app.jsx                sidebar/topbar config + screen registry
// Legacy helper classes (flex g8 mt16 sm…) become Tailwind; component classes (card, btn, kpi…) stay.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const slug = process.argv[2];
if (!slug) throw new Error('usage: node scripts/convert-app.mjs <app-file-name>');
const root = path.resolve(import.meta.dirname, '..', '..');
const web = path.resolve(import.meta.dirname, '..');
const outDir = path.join(web, 'src', 'apps', slug);
const base = `/${slug}`;

/* ---------------- run the legacy code ---------------- */
const store = {};
const el = () => ({ style: {}, dataset: {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, appendChild() {}, setAttribute() {}, addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] });
const ctx = {
  console, URLSearchParams, setTimeout, Math, Date,
  location: { search: '', hash: '' },
  localStorage: { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } },
  document: { getElementById: () => null, createElement: el, head: el(), body: el(), documentElement: el(), addEventListener() {}, querySelector: () => null, querySelectorAll: () => [] },
};
ctx.window = ctx;
vm.createContext(ctx);
const run = (f) => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('assets/js/sapience.js');
run('assets/js/themes.js');
let cfg;
ctx.S.app = (c) => { cfg = c; };
run(`assets/js/screens/${slug}.js`);
const S = ctx.S;
const ICON_BY_MARKUP = new Map(Object.entries(S.I).map(([k, v]) => [v, k]));
cfg.screens.forEach((s, i) => { s.i = i; if (!s.id) s.id = s.label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); });

/* ---------------- HTML parser ---------------- */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
function parseAttrs(s) {
  const out = [];
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let m;
  while ((m = re.exec(s))) out.push([m[1], m[2] ?? m[3] ?? m[4] ?? null]);
  return out;
}
function parse(html) {
  const rootN = { tag: '#root', children: [] };
  const stack = [rootN];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  let m, last = 0;
  const text = (t) => t && stack[stack.length - 1].children.push({ text: t });
  while ((m = re.exec(html))) {
    text(html.slice(last, m.index));
    last = re.lastIndex;
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      for (let k = stack.length - 1; k > 0; k--) if (stack[k].tag.toLowerCase() === tag) { stack[k].innerEnd = m.index; stack.length = k; break; }
      continue;
    }
    const node = { tag: m[2], attrs: parseAttrs(m[3]), children: [], innerStart: re.lastIndex, src: html };
    stack[stack.length - 1].children.push(node);
    if (!(m[4] === '/' || VOID.has(m[2].toLowerCase()))) stack.push(node);
  }
  text(html.slice(last));
  return rootN;
}

/* ---------------- helpers ---------------- */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', times: '×', middot: '·', hellip: '…', mdash: '—', ndash: '–', rarr: '→', larr: '←', copy: '©', reg: '®', trade: '™', bull: '•', deg: '°' };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (all, e) => (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()] ?? all));
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const strAttr = (v) => (/["\\{}\n]/.test(v) ? `{${JSON.stringify(v)}}` : `"${v}"`);
const lit = (v) => JSON.stringify(v);

const HELPERS = {
  flex: 'flex items-center', col: 'flex flex-col', wrap: 'flex-wrap', between: 'justify-between', center: 'justify-center', end: 'justify-end', top: 'items-start',
  g4: 'gap-1', g6: 'gap-1.5', g8: 'gap-2', g10: 'gap-2.5', g12: 'gap-3', g16: 'gap-4', g20: 'gap-5', g24: 'gap-6',
  f1: 'flex-1 min-w-0',
  mt4: 'mt-1', mt8: 'mt-2', mt12: 'mt-3', mt16: 'mt-4', mt20: 'mt-5', mt24: 'mt-6', mt32: 'mt-8',
  mb8: 'mb-2', mb12: 'mb-3', mb16: 'mb-4', mb24: 'mb-6',
  p0: '!p-0', p12: 'p-3', p16: 'p-4', p20: 'p-5',
  xs: 'text-xs2', sm: 'text-sm2', md: 'text-md2', lg: 'text-[18px]', xl: 'text-[22px]', xxl: 'text-[30px]',
  b: 'font-b', sb6: 'font-semibold', m: 'text-ink-3', m2: 'text-ink-2',
  right: 'text-right', mid: 'text-center', nowrap: 'whitespace-nowrap', mono: 'font-[family-name:var(--mono)] text-sm2', upper: 'uppercase tracking-[.06em]',
  span2: 'col-span-2 mob:col-span-1', span3: 'col-span-3 mob:col-span-1', 'span-all': 'col-span-full',
};
// Component CSS that targets a helper name too (keep the class as well as the Tailwind mapping).
const css = fs.readFileSync(path.join(web, 'src/styles/legacy-core.css'), 'utf8') + fs.readFileSync(path.join(web, 'src/styles/legacy-themes.css'), 'utf8');
const usedInCss = (name) => new RegExp(`\\.${name.replace('-', '\\-')}(?![\\w-])`).test(css);
const esc = (s) => s.replace(/[-]/g, '\\-');
const modCache = new Map();
const isModifierOf = (cls, mod) => {
  const k = `${cls}|${mod}`;
  if (!modCache.has(k)) modCache.set(k, new RegExp(`\\.${esc(cls)}\\.${esc(mod)}(?![\\w-])|\\.${esc(mod)}\\.${esc(cls)}(?![\\w-])`).test(css));
  return modCache.get(k);
};
const GRIDS = {
  c2: (keep) => (keep ? 'grid-cols-2' : 'grid-cols-2 mob:grid-cols-1'),
  c3: (keep) => (keep ? 'grid-cols-3' : 'grid-cols-3 tab:grid-cols-2 mob:grid-cols-1'),
  c4: (keep) => (keep ? 'grid-cols-4' : 'grid-cols-4 tab:grid-cols-2 mob:grid-cols-1'),
  c5: (keep) => (keep ? 'grid-cols-5' : 'grid-cols-5 tab:grid-cols-2 mob:grid-cols-1'),
  c6: (keep) => (keep ? 'grid-cols-6' : 'grid-cols-6 tab:grid-cols-2 mob:grid-cols-1'),
  c21: () => 'grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1',
  c12: () => 'grid-cols-[minmax(0,1fr)_minmax(0,2fr)] tab:grid-cols-1',
  c32: () => 'grid-cols-[minmax(0,3fr)_minmax(0,2fr)] tab:grid-cols-1',
  c31: () => 'grid-cols-[minmax(0,3fr)_minmax(0,1fr)] tab:grid-cols-1',
  'c-side': () => 'grid-cols-[260px_minmax(0,1fr)] mob:grid-cols-1',
};
function mapClasses(cls) {
  const toks = cls.split(/\s+/).filter(Boolean);
  const set = new Set(toks);
  const out = [];
  const keep = set.has('keep');
  for (const t of toks) {
    if (t === 'keep') continue;
    if (t === 'block' && set.has('btn')) { out.push('btn-block'); continue; }
    if (t === 'block' && set.has('seg')) { out.push('seg-block'); continue; }
    if (t === 'grid') { out.push('grid'); if (![...set].some((x) => /^g\d+$/.test(x))) out.push('gap-4'); continue; }
    if (GRIDS[t]) { out.push(GRIDS[t](keep)); continue; }
    if (HELPERS[t]) {
      // A component modifier (e.g. `.btn.xl`, `.av.lg`) was more specific than the old helper,
      // so the helper never applied there — keep only the component class.
      if (toks.some((o) => o !== t && isModifierOf(o, t))) { out.push(t); continue; }
      if (usedInCss(t)) out.push(t);
      out.push(HELPERS[t]);
      continue;
    }
    out.push(t);
  }
  return [...new Set(out.join(' ').split(' '))].join(' ');
}
function splitStyle(s) {
  const parts = []; let depth = 0, cur = '', q = null;
  for (const ch of s) {
    if (q) { if (ch === q) q = null; cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === '(') depth++; if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { parts.push(cur); cur = ''; continue; }
    cur += ch;
  }
  parts.push(cur);
  return parts.map((p) => p.trim()).filter(Boolean);
}
function styleObj(s) {
  const props = splitStyle(decode(s)).map((p) => {
    const i = p.indexOf(':');
    let k = p.slice(0, i).trim(), v = p.slice(i + 1).trim();
    if (!k.startsWith('--')) k = camel(k.startsWith('-') ? k[1].toUpperCase() + k.slice(2) : k);
    return `${/^[a-zA-Z]\w*$/.test(k) ? k : lit(k)}: ${lit(v)}`;
  });
  return `{{ ${props.join(', ')} }}`;
}
const HTML_PROPS = { class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength', inputmode: 'inputMode', autocomplete: 'autoComplete', autofocus: 'autoFocus', colspan: 'colSpan', rowspan: 'rowSpan', crossorigin: 'crossOrigin', srcset: 'srcSet', contenteditable: 'contentEditable', spellcheck: 'spellCheck', novalidate: 'noValidate', 'xlink:href': 'xlinkHref', 'xmlns:xlink': 'xmlnsXlink', 'accept-charset': 'acceptCharset' };
const appRoute = (file) => {
  const [f, hash] = file.split('#');
  const name = f.replace(/\.html$/, '');
  const r = name === 'index' ? '/' : `/${name}`;
  return hash ? `${r}/${hash}` : r;
};

/* ---------------- HTML → JSX ---------------- */
const used = new Set();
const warnings = [];
const pad = (n) => '  '.repeat(n);

function textJsx(raw) {
  const t = decode(raw);
  if (!t.trim()) return /\n/.test(t) ? '' : '{" "}';
  if (/^[^{}<>&"]+$/.test(t) && t === t.trim()) return t;
  return `{${lit(t.replace(/\s*\n\s*/g, ' '))}}`;
}
function overlayFor(kind, name, dataset) {
  const fn = (kind === 'drawer' ? cfg.drawers : cfg.modals)?.[name];
  if (!fn) { warnings.push(`no ${kind} template "${name}"`); return null; }
  const o = fn({ dataset, getAttribute: (n) => dataset[camel(n.replace(/^data-/, ''))] ?? null, closest: () => null, textContent: '' });
  return `{{ kind: ${lit(kind)}, title: ${lit(o.title || '')}, body: ${frag(o.body || '', 0)}, foot: ${o.foot ? frag(o.foot, 0) : 'null'} }}`;
}
function frag(html, depth) {
  const kids = parse(html).children.map((c) => node(c, depth + 2)).filter(Boolean);
  if (!kids.length) return 'null';
  return `(\n${pad(depth + 1)}<>\n${kids.map((k) => pad(depth + 2) + k).join('\n')}\n${pad(depth + 1)}</>\n${pad(depth)})`;
}
function children(n, depth) {
  return n.children.map((c) => node(c, depth + 1)).filter(Boolean);
}
function wrap(open, kids, close, depth) {
  if (!kids.length) return open.replace(/>$/, ' />');
  if (kids.length === 1 && !kids[0].includes('\n') && (open.length + kids[0].length) < 110) return `${open}${kids[0]}${close}`;
  return `${open}\n${kids.map((k) => pad(depth + 1) + k).join('\n')}\n${pad(depth)}${close}`;
}

function node(n, depth) {
  if (n.text !== undefined) return textJsx(n.text);
  const tag = n.tag;
  const A = Object.fromEntries(n.attrs.map(([k, v]) => [k.toLowerCase().startsWith('data-') || k.toLowerCase().startsWith('aria-') ? k.toLowerCase() : k, v]));
  const cls = A.class || '';
  const clsSet = new Set(cls.split(/\s+/));

  // Icons from the design-system icon set
  if (tag === 'svg' && clsSet.has('ic')) {
    const inner = n.src.slice(n.innerStart, n.innerEnd);
    const name = ICON_BY_MARKUP.get(inner);
    if (name) {
      used.add('Icon');
      const extra = cls.split(/\s+/).filter((c) => c && c !== 'ic').join(' ');
      return `<Icon name=${lit(name)} size={${+A.width || 18}}${extra ? ` className=${lit(extra)}` : ''} />`;
    }
  }
  // Quantity stepper
  if (clsSet.has('qty') && n.children.some((c) => c.tag === 'button')) {
    used.add('Qty');
    const span = n.children.find((c) => c.tag === 'span');
    const q = span ? +decode(span.children.map((c) => c.text || '').join('')) || 0 : 1;
    const extra = mapClasses(cls).split(' ').filter((c) => c !== 'qty').join(' ');
    return `<Qty n={${q}}${extra ? ` className=${lit(extra)}` : ''} />`;
  }
  // Favourite toggle
  if (clsSet.has('fav') && tag === 'button') {
    used.add('Fav');
    return `<Fav on={${clsSet.has('on')}} className=${lit(mapClasses(cls).replace(/\bon\b/, '').trim())} />`;
  }

  const props = [];
  let comp = tag;
  const act = {};
  let choice = null;

  // behaviours
  if (A['data-go']) act.go = `${base}/${A['data-go']}`;
  if (A['data-toast'] !== undefined) act.toast = decode(A['data-toast'] || '');
  if (A['data-icon']) act.toastIcon = A['data-icon'];
  if (A['data-close'] !== undefined) act.close = true;
  if (A['data-toggle']) act.toggle = A['data-toggle'];
  const dataset = Object.fromEntries(Object.entries(A).filter(([k]) => k.startsWith('data-')).map(([k, v]) => [camel(k.slice(5)), v ?? '']));
  if (A['data-drawer']) act.overlay = overlayFor('drawer', A['data-drawer'], dataset);
  if (A['data-modal']) act.overlay = overlayFor('modal', A['data-modal'], dataset);
  if (A.onclick) {
    const m = A.onclick.match(/location\.href\s*=\s*\\?'([^'\\]+)\\?'/);
    const c = A.onclick.match(/this\.closest\('([^']+)'\)\.classList\.(add|remove)\('([^']+)'\)/);
    if (m) act.go = appRoute(m[1]);
    else if (c) act.closestCls = c;
    else if (/S\.setTheme/.test(A.onclick)) { /* theme pickers become a selectable group (see Choice below) */ }
    else if (/tg-wrap/.test(A.onclick)) { const k = A.onclick.match(/var ok='([\w-]+)'===/); if (k) A['data-filter'] = k[1]; /* handled by <FilterGroup> */ }
    else warnings.push(`dropped onclick: ${A.onclick.slice(0, 60)}`);
  }
  if (A.href && /\.html(#.*)?$/.test(A.href)) A.href = appRoute(A.href);
  // selection groups
  if ((clsSet.has('seg') || clsSet.has('tabs')) && n.children.some((c) => c.tag === 'button')) choice = { item: ':scope>button' };
  else if (clsSet.has('chips')) choice = { item: ':scope>.chip', multi: A['data-multi'] !== undefined };
  else if (clsSet.has('opts')) choice = { item: ':scope>.opt', multi: A['data-multi'] !== undefined };
  else if (n.children.some((c) => c.tag && /(^|\s)swatch(\s|$)/.test(Object.fromEntries(c.attrs).class || ''))) choice = { item: ':scope>.swatch' };
  else {
    const picker = n.children.find((c) => c.tag && /S\.setTheme/.test(Object.fromEntries(c.attrs).onclick || ''));
    if (picker) choice = { item: `:scope>.${(Object.fromEntries(picker.attrs).class || '').split(/\s+/)[0]}` };
  }

  const isTableX = clsSet.has('tblx');
  if (A['data-filter'] && !n.attrs.some(([k]) => k === 'data-filter')) n.attrs.push(['data-filter', A['data-filter']]);
  if (isTableX) { used.add('TableX'); comp = 'TableX'; }
  else if (clsSet.has('tg-wrap')) { used.add('FilterGroup'); comp = 'FilterGroup'; }
  else if (choice) { used.add('Choice'); comp = 'Choice'; props.push(`as=${lit(tag)}`, `item=${lit(choice.item)}`); if (choice.multi) props.push('multi'); }
  else if (Object.keys(act).length) { used.add('Act'); comp = 'Act'; props.push(`as=${lit(tag)}`); }
  else if (tag === 'a' && A.href && A.href.startsWith('/')) { used.add('Link'); comp = 'Link'; }
  if (comp === 'Act' || comp === 'Choice') {
    if (act.go) props.push(`go=${lit(act.go)}`);
    if (act.toast !== undefined) props.push(`toast=${lit(act.toast)}`);
    if (act.toastIcon) props.push(`toastIcon=${lit(act.toastIcon)}`);
    if (act.close) props.push('close');
    if (act.toggle) props.push(`toggle=${lit(act.toggle)}`);
    if (act.overlay) props.push(`overlay=${act.overlay}`);
    if (act.closestCls) { const [, sel, op, c] = act.closestCls; props.push(`closest=${lit(sel)}`, `${op}Class=${lit(c)}`); }
  }

  // attributes
  const isSvg = ['svg', 'g', 'path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'text', 'defs', 'stop', 'linearGradient', 'radialGradient', 'ellipse', 'tspan', 'clipPath', 'mask', 'use', 'pattern'].includes(tag);
  let selectDefault = null;
  if (tag === 'select') {
    const opt = n.children.find((c) => c.tag === 'option' && c.attrs.some(([k]) => k === 'selected'));
    if (opt) selectDefault = Object.fromEntries(opt.attrs).value ?? decode(opt.children.map((c) => c.text || '').join(''));
  }
  for (const [k0, v] of n.attrs) {
    const k = k0.toLowerCase();
    // Malformed fragments in the source HTML (browsers ignore these too).
    if (!/^[a-zA-Z_:][-a-zA-Z0-9_:.]*$/.test(k0)) { warnings.push(`ignored malformed attribute ${k0} on <${tag}>`); continue; }
    if (['data-go', 'data-toast', 'data-icon', 'data-close', 'data-toggle', 'data-drawer', 'data-modal', 'onclick', 'data-multi', 'data-d'].includes(k)) continue;
    if (k === 'class') { if (isTableX && cls === 'tblx') continue; const c = mapClasses(cls); if (c) props.push(`className=${strAttr(c)}`); continue; }
    if (k === 'style') { if (v) props.push(`style=${styleObj(v)}`); continue; }
    if (k === 'selected') continue;
    if (k === 'href' && A.href !== v) { props.push(`href=${strAttr(A.href)}`); continue; }
    if (k === 'src' && v) { props.push(`src=${strAttr(v.replace(/^assets\/img\//, '/img/'))}`); continue; }
    if (k === 'checked' && tag === 'input') { props.push('defaultChecked'); continue; }
    if (k === 'value' && (tag === 'input' || tag === 'textarea')) { props.push(`defaultValue=${strAttr(decode(v ?? ''))}`); continue; }
    if (k.startsWith('on')) { warnings.push(`dropped ${k}: ${String(v).slice(0, 50)}`); continue; }
    let name = HTML_PROPS[k] || k0;
    if (!k.startsWith('data-') && !k.startsWith('aria-') && name.includes('-')) name = camel(name);
    if (isSvg && k0 === 'class') name = 'className';
    if (v === null) { props.push(name); continue; }
    props.push(`${name}=${strAttr(decode(v))}`);
  }
  if (selectDefault != null) props.push(`defaultValue=${strAttr(selectDefault)}`);
  if (tag === 'textarea') {
    const t = decode(n.children.map((c) => c.text || '').join(''));
    if (t) props.push(`defaultValue=${strAttr(t)}`);
    return `<textarea${props.length ? ' ' + props.join(' ') : ''} />`;
  }
  const open = `<${comp}${props.length ? ' ' + props.join(' ') : ''}>`;
  if (VOID.has(tag.toLowerCase())) return open.replace(/>$/, ' />');
  return wrap(open, children(n, depth), `</${comp}>`, depth);
}

/* ---------------- write files ---------------- */
const compName = (id) => id.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('').replace(/^(\d)/, 'S$1');
fs.rmSync(path.join(outDir, 'screens'), { recursive: true, force: true });
fs.mkdirSync(path.join(outDir, 'screens'), { recursive: true });

const header = (what) => `/* ${what}\n   Converted from the HTML design (assets/js/screens/${slug}.js) by scripts/convert-app.mjs. */\n`;
const importsFor = () => {
  const lines = [];
  if (used.has('Link')) lines.push('import Link from "next/link";');
  if (used.has('Icon')) lines.push('import Icon from "@/components/ui/Icon";');
  const rt = ['Act', 'Choice', 'TableX', 'Fav', 'FilterGroup'].filter((x) => used.has(x));
  if (rt.length) lines.push(`import { ${rt.join(', ')} } from "@/components/admin/runtime";`);
  if (used.has('Qty')) lines.push('import { Qty } from "@/components/ui/interactive";');
  return lines.join('\n');
};

const reg = [];
for (const sc of cfg.screens) {
  used.clear();
  // Screens with a hand-written version in overrides/ are not generated.
  if (fs.existsSync(path.join(outDir, 'overrides', `${compName(sc.id)}.jsx`))) { reg.push({ id: sc.id, label: sc.label, icon: sc.icon || 'dot', group: sc.group || '', note: sc.note || '', name: compName(sc.id) }); continue; }
  // Same wrappers the original router used for each app kind.
  let html;
  if (cfg.kind === 'phone') html = cfg.wrapScr ? cfg.wrapScr(sc.render()) : sc.render();
  else if (cfg.kind === 'site') html = `<div class="${cfg.theme || ''}" style="min-height:100%">${cfg.frame ? cfg.frame(sc, sc.render()) : sc.render()}</div>`;
  else if (cfg.kind === 'device') html = `<div class="${cfg.theme || ''}" style="height:100%;min-height:600px">${sc.render()}</div>`;
  else html = sc.render();
  const body = frag(html, 1);
  const name = compName(sc.id);
  fs.writeFileSync(path.join(outDir, 'screens', `${name}.jsx`),
    `${header(`${cfg.title} · ${sc.label}`)}${importsFor()}\n\nexport default function ${name}() {\n  return ${body};\n}\n`);
  reg.push({ id: sc.id, label: sc.label, icon: sc.icon || 'dot', group: sc.group || '', note: sc.note || '', name });
}

// Shell config (logo, context switcher, sidebar footer, topbar right side)
used.clear();
const logo = frag(cfg.logo || '<span class="logo">S</span>', 1);
const ctxJsx = cfg.ctx ? frag(cfg.ctx, 1) : 'null';
const foot = cfg.sbFoot ? frag(cfg.sbFoot, 1) : 'null';
const right = cfg.topRight ? frag(cfg.topRight(cfg.screens[0]), 1) : 'null';
const left = cfg.topLeft ? frag(cfg.topLeft(cfg.screens[0]), 1) : 'null';
fs.writeFileSync(path.join(outDir, 'app.jsx'), `${header(`${cfg.title} — app shell config and screen registry`)}${importsFor()}
${reg.map((r) => `import ${r.name} from "./${fs.existsSync(path.join(outDir, 'overrides', `${r.name}.jsx`)) ? 'overrides' : 'screens'}/${r.name}";`).join('\n')}

export const APP = {
  slug: ${lit(slug)},
  base: ${lit(base)},
  kind: ${lit(cfg.kind)},
  theme: ${lit(cfg.theme || '')},
  title: ${lit(cfg.title)},
  brand: ${lit(cfg.brand)},
  brandSub: ${lit(cfg.brandSub || '')},
  searchPh: ${lit(cfg.searchPh || 'Search…')},
  logo: ${logo},
  ctx: ${ctxJsx},
  sbFoot: ${foot},
  topLeft: ${left},
  topRight: ${right},
};

export const SCREENS = [
${reg.map((r) => `  { id: ${lit(r.id)}, label: ${lit(r.label)}, icon: ${lit(r.icon)}, group: ${lit(r.group)},${r.note ? ` note: ${lit(r.note)},` : ''} C: ${r.name} },`).join('\n')}
];
`);
console.log(`${slug}: ${reg.length} screens → src/apps/${slug}`);
if (warnings.length) console.log('warnings:\n  ' + [...new Set(warnings)].join('\n  '));

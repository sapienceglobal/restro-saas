/* Design-system building blocks (server-safe). Interactive pieces live in ./interactive.jsx. */
import Icon from "./Icon";

export { Icon };
const cx = (...a) => a.filter(Boolean).join(" ");

/* ---------- Status tones ---------- */
const TONE = {
  ok: ["active", "completed", "delivered", "paid", "published", "healthy", "resolved", "approved", "online", "ready", "in stock", "live", "succeeded", "connected", "verified", "available", "open", "enabled", "served", "success", "operational", "settled", "on time", "passed", "done", "met"],
  warn: ["trial", "pending", "preparing", "past due", "degraded", "in progress", "low stock", "scheduled", "draft", "awaiting", "busy", "invited", "on leave", "partial", "due soon", "retrying", "warning", "review", "waiting", "paused", "at risk", "grace period", "reserved", "occupied"],
  bad: ["suspended", "cancelled", "failed", "overdue", "rejected", "out of stock", "down", "critical", "breached", "offline", "disputed", "closed", "blocked", "expired", "high", "urgent", "void", "refunded", "late", "dead-letter"],
  info: ["new", "accepted", "out for delivery", "processing", "queued", "assigned", "picked up", "escalated", "sent", "running", "medium", "submitted", "seated", "confirmed", "on route"],
};
export const tone = (t) => {
  const k = String(t).toLowerCase();
  for (const [tn, arr] of Object.entries(TONE)) if (arr.includes(k)) return tn;
  return "";
};

export const Badge = ({ children, tone: tn, className = "" }) => <span className={cx("badge", tn ?? tone(children), className)}>{children}</span>;
export const St = ({ children }) => <Badge>{children}</Badge>;
export const Tag = ({ children, className = "" }) => <span className={cx("tag", className)}>{children}</span>;

/* ---------- Buttons ---------- */
export function Btn({ children, kind = "", icon, className = "", ...rest }) {
  const small = kind.includes("sm") || kind.includes("xs");
  return (
    <button type="button" className={cx("btn", kind, className)} {...rest}>
      {icon && <Icon name={icon} size={small ? 15 : 17} />}
      {children != null && children !== "" && <span>{children}</span>}
    </button>
  );
}

/* ---------- Forms ---------- */
export const Field = ({ label, hint, className = "", children }) => (
  <div className={cx("field", className)}>
    {label && <label>{label}</label>}
    {children}
    {hint && <div className="hint">{hint}</div>}
  </div>
);
export const Inp = ({ placeholder = "", value = "", type = "text", className = "", ...rest }) => (
  <input className={cx("inp", className)} type={type} placeholder={placeholder} defaultValue={value} {...rest} />
);
export const InpIcon = ({ icon, placeholder = "", value = "", className = "", inputClass = "" }) => (
  <div className={cx("inp-ic", className)}>
    <Icon name={icon} size={17} />
    <input className={cx("inp", inputClass)} placeholder={placeholder} defaultValue={value} />
  </div>
);
export const Search = ({ placeholder = "Search…", className = "" }) => <InpIcon icon="search" placeholder={placeholder} className={className} />;
export const InpGroup = ({ pre, placeholder = "", value = "", suf }) => (
  <div className="inp-g">
    {pre && <span className="pre">{pre}</span>}
    <input className="inp" placeholder={placeholder} defaultValue={value} />
    {suf && <span className="suf">{suf}</span>}
  </div>
);
export const Sel = ({ options, value, className = "", ...rest }) => (
  <select className={cx("sel", className)} defaultValue={value ?? options[0]} {...rest}>
    {options.map((o) => <option key={o}>{o}</option>)}
  </select>
);
export const Ta = ({ placeholder = "", value = "", rows = 3, ...rest }) => (
  <textarea className="ta" rows={rows} placeholder={placeholder} defaultValue={value} {...rest} />
);
export const Ck = ({ on = false, children, name }) => (
  <label className="ck">
    <input type="checkbox" defaultChecked={on} name={name} />
    <span>{children}</span>
  </label>
);
export const Rd = ({ name, on = false, children }) => (
  <label className="ck">
    <input type="radio" name={name} defaultChecked={on} />
    <span>{children}</span>
  </label>
);
export const Tg = ({ on = false, children }) => (
  <label className="tg">
    <input type="checkbox" defaultChecked={on} />
    <i />
    {children && <span>{children}</span>}
  </label>
);

/* ---------- Content ---------- */
export const Card = ({ title, sub, actions, className = "", bodyClass = "", style, children }) => (
  <div className={cx("card", className)} style={style}>
    {title && (
      <div className="card-h">
        <div>
          <h3>{title}</h3>
          {sub && <div className="sub">{sub}</div>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    )}
    <div className={cx("card-b", bodyClass)}>{children}</div>
  </div>
);
export const Srow = ({ title, desc, children, as: Tag2 = "div", className = "" }) => (
  <Tag2 className={cx("srow", className)}>
    <div className="flex-1 min-w-0">
      <div className="t">{title}</div>
      {desc && <div className="d">{desc}</div>}
    </div>
    {children}
  </Tag2>
);
export const Kv = ({ pairs }) => (
  <dl className="kv">
    {pairs.map(([k, v]) => (
      <div key={k} style={{ display: "contents" }}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
);
const ALERT_ICON = { info: "info", warn: "alert", bad: "alert", ok: "checkc", pri: "sparkle" };
export const Alert = ({ tone: tn = "info", title, icon, children }) => (
  <div className={cx("alert", tn)}>
    <Icon name={icon || ALERT_ICON[tn] || "info"} size={18} />
    <div className="flex-1 min-w-0">
      {title && <b>{title}</b>}
      {children}
    </div>
  </div>
);
export const Prog = ({ pct, tone: tn = "", className = "", style, barStyle }) => (
  <div className={cx("prog", tn, className)} style={style}>
    <i style={{ width: `${pct}%`, ...barStyle }} />
  </div>
);
export const Empty = ({ icon, title, text, tone: tn = "", style, children }) => (
  <div className={cx("empty", tn)} style={style}>
    <div className="eic"><Icon name={icon} size={28} /></div>
    <h3>{title}</h3>
    <p>{text}</p>
    {children}
  </div>
);
const AVC = ["#0E8F8A", "#C2501A", "#6B4FD3", "#2A65AA", "#B8860B", "#BE3D6B", "#2E8B57", "#5A6470"];
export function Av({ name, className = "" }) {
  const n = String(name);
  const i = [...n].reduce((a, c) => a + c.charCodeAt(0), 0) % AVC.length;
  const ini = n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  return <span className={cx("av", className)} style={{ background: AVC[i] }}>{ini}</span>;
}
export const Sq = ({ icon, tone: tn = "", className = "" }) => (
  <span className={cx("sq", tn, className)}><Icon name={icon} size={className.includes("lg") ? 22 : 18} /></span>
);
export const Stars = ({ n = 5, size = 14 }) => (
  <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
    {Array.from({ length: 5 }, (_, i) => <Icon key={i} name={i < n ? "starf" : "star"} size={size} />)}
  </span>
);
export const Steps = ({ steps, cur }) => (
  <div className="steps">
    {steps.map((s, i) => (
      <span key={s} style={{ display: "contents" }}>
        {i > 0 && <span className={cx("step-sep", i <= cur && "done")} />}
        <span className={cx("step", i < cur ? "done" : i === cur && "now")}>
          <i>{i < cur ? <Icon name="check" size={13} /> : i + 1}</i>
          <span className="mob:hidden">{s}</span>
        </span>
      </span>
    ))}
  </div>
);
export const Timeline = ({ items }) => (
  <div className="tl">
    {items.map((x) => (
      <div key={x.t} className={cx("tl-i", x.s)}>
        <div className="flex items-center justify-between gap-2">
          <div className="tt">{x.t}</div>
          {x.time && <div className="text-xs2 text-ink-3 whitespace-nowrap">{x.time}</div>}
        </div>
        {x.d && <div className="td">{x.d}</div>}
      </div>
    ))}
  </div>
);
export const Tabs = ({ options, active = 0 }) => (
  <div className="tabs" role="tablist">
    {options.map((o, i) => <button type="button" key={o} className={i === active ? "on" : ""} role="tab">{o}</button>)}
  </div>
);

/* ---------- Illustrative map ---------- */
const MAPCOL = ["#0E8F8A", "#E8590C", "#6D4AE0", "#2563EB"];
export function MapSvg({ h = 240, pins = [], route, zones = [], className = "", overlay }) {
  const pts = route && route.map((p) => p.join(",")).join(" ");
  return (
    <div className={cx("map", className)} style={{ height: h }}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="260" fill="#E8EDE6" />
        <path d="M0 190 C80 170 120 230 210 205 S330 160 400 175 V260 H0z" fill="#CFE3EE" />
        <rect x="250" y="20" width="90" height="60" rx="8" fill="#D6E8CF" />
        <rect x="40" y="40" width="60" height="40" rx="6" fill="#D6E8CF" />
        <g stroke="#fff" strokeLinecap="round">
          <path d="M-10 120 H410" strokeWidth="10" /><path d="M150 -10 V270" strokeWidth="10" />
          <path d="M-10 60 L410 100" strokeWidth="6" /><path d="M300 -10 L260 270" strokeWidth="6" />
          <path d="M60 -10 L90 270" strokeWidth="4" /><path d="M-10 160 H230" strokeWidth="4" /><path d="M200 20 H380" strokeWidth="4" />
        </g>
        <g stroke="#F3D98B" strokeLinecap="round"><path d="M-10 120 H410" strokeWidth="3" /></g>
        {zones.map((z, i) => (
          <circle key={i} cx={z.x} cy={z.y} r={z.r} style={{ fill: z.c || MAPCOL[i], fillOpacity: 0.1, stroke: z.c || MAPCOL[i] }} strokeWidth="1.5" strokeDasharray="6 5" />
        ))}
        {pts && (
          <>
            <polyline points={pts} fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
            <polyline points={pts} fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
          </>
        )}
        {pins.map((p, i) => (
          <g key={i} transform={`translate(${p.x},${p.y})`}>
            <circle r={p.big ? 16 : 11} style={{ fill: p.c || "var(--pri)", opacity: 0.18 }} />
            <circle r={p.big ? 8 : 6} style={{ fill: p.c || "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
            {p.t && (
              <g transform="translate(0,-22)">
                <rect x={-p.t.length * 3.6 - 8} y="-12" width={p.t.length * 7.2 + 16} height="22" rx="11" fill="#1D2125" />
                <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>{p.t}</text>
              </g>
            )}
          </g>
        ))}
      </svg>
      {overlay}
    </div>
  );
}

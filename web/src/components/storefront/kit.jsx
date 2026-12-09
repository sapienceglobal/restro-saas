/* Storefront building blocks shared by the 36 restaurant-website pages. */
import { Icon, Stars } from "@/components/ui";
import { Qty } from "@/components/ui/interactive";
import { money as $, num, timg } from "@/lib/themes";
import Go from "./Go";
import { DishCardGo, LiveAddBtn, LiveFavBtn } from "./LiveCartControls";

const cx = (...a) => a.filter(Boolean).join(" ");

/** Theme photo ("hero", "d1"…"d8" or explicit URL). */
export const P = ({ t, k, className = "", style, alt = "" }) => {
  const isUrl = typeof k === "string" && (k.startsWith("http://") || k.startsWith("https://") || k.startsWith("/"));
  return (
    <div className={cx("pimg", className)} style={style}>
      <img src={isUrl ? k : timg(t, k || "d1")} alt={alt} loading="lazy" />
    </div>
  );
};
/** Display heading in the theme's display font. */
export const Td = ({ size, className = "", style, as: El = "div", children }) => (
  <El className={cx("td", className)} style={{ fontSize: size, ...style }}>{children}</El>
);
export const Kick = ({ children }) => <div className="sf-kicker">{children}</div>;
export const VegDot = ({ veg }) => <span className={cx("vd", veg ? "veg" : "nv")} title={veg ? "Vegetarian" : "Non-vegetarian"} />;
export const Spice = ({ n = 0 }) =>
  n ? (
    <span className="spice" title={`Spice level ${n}/3`}>
      {[1, 2, 3].map((i) => <i key={i} className={i <= n ? "on" : ""}><Icon name="flame" size={12} /></i>)}
    </span>
  ) : null;
export const Scr = ({ className = "", style, children }) => <div className={cx("scr-t", className)} style={style}>{children}</div>;

/** "Add" control: interactive in live tenant storefronts, static mockup in theme previews. */
export const AddBtn = ({ q = 0, item = null }) => <LiveAddBtn q={q} item={item} />;

/** Menu item card in the theme's card style (photo, row, overlay). */
export function MenuCard({ t, m, i = 0, force }) {
  const v = force || t.card;
  const meta = <div className="flex items-center gap-1.5"><VegDot veg={m.veg} /><Spice n={m.spice} /></div>;
  if (v === "row")
    return (
      <DishCardGo item={m} className="mk row hov">
        <P t={t} k={m.img} />
        <div className="bd">
          <div className="flex items-start justify-between gap-2"><div className="nm">{m.n}</div>{m.tag && <span className="badge pri nd">{m.tag}</span>}</div>
          {meta}
          <div className="ds">{m.d}</div>
          <div className="ft"><span className="pr">{$(m.p)}</span><AddBtn q={t._live?.isLive ? 0 : i === 1 ? 1 : 0} item={m} /></div>
        </div>
      </DishCardGo>
    );
  if (v === "overlay")
    return (
      <DishCardGo item={m} className="mk ov hov">
        <P t={t} k={m.img} />
        {m.tag && <span className="tagx">{m.tag}</span>}
        <div className="bd"><div className="nm">{m.n}</div><div className="ds">{m.d}</div><div className="ft"><span className="pr">{$(m.p)}</span><AddBtn item={m} /></div></div>
      </DishCardGo>
    );
  return (
    <DishCardGo item={m} className="mk hov" style={{ position: "relative" }}>
      {m.tag && <span className="tagx">{m.tag}</span>}
      <LiveFavBtn item={m} />
      <P t={t} k={m.img} />
      <div className="bd">{meta}<div className="nm">{m.n}</div><div className="ds">{m.d}</div><div className="ft"><span className="pr">{$(m.p)}</span><AddBtn q={t._live?.isLive ? 0 : i === 2 ? 1 : 0} item={m} /></div></div>
    </DishCardGo>
  );
}

/** A block of menu items: price-list layout for "minimal" themes, cards otherwise. */
export function MenuBlock({ t, items, cols = "" }) {
  if (t.card === "minimal")
    return (
      <div className="mmin">
        {items.map((m) => (
          <DishCardGo item={m} className="mi" key={m.n}>
            <P t={t} k={m.img} />
            <div className="flex-1 min-w-0">
              <div className="flex items-end"><span className="nm">{m.n}</span><span className="lead" /><span className="pr">{$(m.p, 0)}</span></div>
              <div className="text-sm2 mut mt-1">{m.d}</div>
            </div>
          </DishCardGo>
        ))}
      </div>
    );
  return <div className={cx("mgrid", cols)}>{items.map((m, i) => <MenuCard key={m.n + i} t={t} m={m} i={i} />)}</div>;
}

/** Category rail in the theme's style (round, tile, pill). */
export function Cats({ t, active = -1 }) {
  const list = t.cats.map(([n, k], i) => ({ n, k, i }));
  if (t.cat === "tile")
    return <div className="cat-tile">{list.slice(0, 6).map((c) => <Go as="div" to="category-listing" className="ci hov" key={c.n}><P t={t} k={c.k} /><b>{c.n}</b></Go>)}</div>;
  if (t.cat === "pill")
    return <div className="cat-pill">{list.map((c) => <Go as="div" to="category-listing" className={cx("ci", c.i === active && "on")} key={c.n}><P t={t} k={c.k} />{c.n}</Go>)}</div>;
  return <div className="cat-round">{list.map((c) => <Go as="div" to="category-listing" className={cx("ci", c.i === active && "on")} key={c.n}><P t={t} k={c.k} /><b>{c.n}</b></Go>)}</div>;
}

/* ---------- Cart maths (sample basket) ---------- */
export const lines = (t) => [[t.menu[0], 2], [t.menu[1], 1], [t.menu[5], 1]];
export const subtotal = (t) => lines(t).reduce((a, [m, q]) => a + m.p * q, 0);
export const total = (t) => { const s = subtotal(t); return s + 3.99 + s * 0.08875 - s * 0.1; };

/** Order summary side card. */
export function Summary({ t, sw, edit, tip, cta }) {
  const s = subtotal(t), del = 3.99, tax = +(s * 0.08875).toFixed(2), disc = -+(s * 0.1).toFixed(2), tp = tip ? +(s * 0.15).toFixed(2) : 0, tot = s + del + tax + disc + tp;
  const rows = [["Subtotal", s], ["Delivery fee", del], ["Tax", tax], ...(tip ? [["Tip (15%)", tp]] : []), [`Promo ${t.promo.code}`, disc]];
  return (
    <div className="card sf-side">
      <div className="card-h"><h3>Your order</h3><span className="text-sm2 mut">{t.name}</span></div>
      <div className="card-b">
        {sw && <div className="svc-sw mb-4"><button type="button" className="on"><Icon name="truck" size={16} />Delivery</button><button type="button"><Icon name="bag" size={16} />Pickup</button></div>}
        {lines(t).map(([m, q]) => (
          <div className="lrow" key={m.n}>
            <P t={t} k={m.img} />
            <div className="flex-1 min-w-0"><div className="text-sm2 font-b trunc">{m.n}</div><div className="text-xs2 mut">{$(m.p)} each</div></div>
            {edit ? <Qty n={q} /> : <b className="text-sm2">×{q}</b>}
          </div>
        ))}
        <div className="dvd" />
        {rows.map(([k, v]) => <div className="sumrow" key={k}><span className="mut">{k}</span><span className={cx("tnum", v < 0 && "ok-t")}>{$(v)}</span></div>)}
        <div className="sumrow tot"><span>Total</span><span>{$(tot)}</span></div>
        {cta && <div className="mt-4">{cta}</div>}
        <div className="text-xs2 mut text-center mt-3"><Icon name="lock" size={12} /> Secure checkout · prices re-checked before payment</div>
      </div>
    </div>
  );
}

/** Photo header used at the top of inner pages. */
export const PageHead = ({ t, title, sub, k = "hero", back }) => (
  <section className="sf-ph">
    <div className="bgimg"><P t={t} k={k} style={{ height: "100%" }} /></div>
    <div className="sf-in in2">
      {back && <Go to={back} className="flex items-center gap-1.5 text-sm2 mb-3" style={{ opacity: 0.85 }}><Icon name="arrowL" size={15} />Back</Go>}
      <Td size={52} className="tt">{title}</Td>
      {sub && <p className="mt-3" style={{ opacity: 0.85, maxWidth: 620 }}>{sub}</p>}
    </div>
  </section>
);
/** Standard inner page: optional photo header + content container. */
export const Page = ({ t, title, sub, k, back, children }) => (
  <>
    {title && <PageHead t={t} title={title} sub={sub} k={k} back={back} />}
    <section className="sf-page"><div className="sf-in">{children}</div></section>
  </>
);

/** Ratings line used in several heroes. */
export const Meta = ({ t, style }) => (
  <div className="hero-meta" style={style}>
    <span><Stars n={5} size={13} /> {t.rating} · {num(t.reviews)} reviews</span>
    <span><Icon name="clock" size={15} />{t.hours}</span>
    <span><Icon name="truck" size={15} />Free delivery over $50</span>
  </div>
);

/** Breadcrumb bar under the photo headers of the newer pages. */
export const Crumbs = ({ label, right }) => (
  <div className="oo-bar">
    <div className="flex items-center gap-1.5 text-sm2 mut"><Icon name="home" size={15} /> Home <Icon name="chevR" size={12} /> <b style={{ color: "var(--t-ink)" }}>{label}</b></div>
    {right}
  </div>
);

/** Soft photo header used by Order online, Contact, About, Booking and Catering. */
export const InfoHero = ({ t, kicker, title, sub, k }) => (
  <section className="oo-hero">
    <div className="ph2"><P t={t} k={k} style={{ height: "100%" }} /></div>
    <div className="sf-in"><div className="cnt"><Scr>{kicker}</Scr><h1>{title}</h1><p style={{ color: "var(--t-ink2)" }}>{sub}</p></div></div>
  </section>
);

export { $, num, cx };

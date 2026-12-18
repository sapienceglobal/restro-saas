"use client";
/* Storefront building blocks shared by the 36 restaurant-website pages. */
import { Icon, Stars } from "@/components/ui";
import { Qty } from "@/components/ui/interactive";
import { money as $, num, timg } from "@/lib/themes";
import Go from "./Go";
import { DishCardGo, LiveAddBtn, LiveFavBtn } from "./LiveCartControls";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

const cx = (...a) => a.filter(Boolean).join(" ");

/** Theme photo ("hero", "d1"…"d8" or explicit URL). */
export const P = ({ t, k, className = "", style, alt = "" }) => {
  const resolved = k === "hero" && t?.heroBannerUrl ? t.heroBannerUrl : k;
  const isUrl = typeof resolved === "string" && (resolved.startsWith("http://") || resolved.startsWith("https://") || resolved.startsWith("/"));
  return (
    <div className={cx("pimg", className)} style={style}>
      <img src={isUrl ? resolved : timg(t, resolved || "d1")} alt={alt} loading="lazy" />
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
          <div className="ft"><span className="pr">{$(m.p)}</span><AddBtn item={m} /></div>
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
      <div className="bd">{meta}<div className="nm">{m.n}</div><div className="ds">{m.d}</div><div className="ft"><span className="pr">{$(m.p)}</span><AddBtn item={m} /></div></div>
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

/** Category rail in the theme's style (round, tile, pill). Supports in-page selection (`onSelect`) or deep-linking (`category-listing?cat=...`). */
export function Cats({ t, active = -1, selectedCat, onSelect, showAll = false }) {
  const list = t.cats.map(([n, k], i) => ({ n, k, i }));
  const isSelected = (name, idx) =>
    selectedCat !== undefined ? selectedCat === name : idx === active;

  const renderItem = (name, imgKey, idx, asTilePill) => {
    const on = isSelected(name, idx);
    const content = asTilePill === "pill"
      ? <><P t={t} k={imgKey} />{name}</>
      : <><P t={t} k={imgKey} /><b>{name}</b></>;

    if (onSelect) {
      return (
        <button
          type="button"
          key={name}
          aria-pressed={on}
          className={cx("ci", asTilePill === "tile" && "hov", on && "on")}
          style={{ background: asTilePill === "pill" ? undefined : "transparent", border: asTilePill === "pill" ? undefined : 0, textAlign: "center", fontFamily: "inherit", color: "inherit" }}
          onClick={() => onSelect(name === "ALL" ? "ALL" : (on && !showAll ? "ALL" : name))}
        >
          {content}
        </button>
      );
    }
    return (
      <Go as="div" to={`category-listing?cat=${encodeURIComponent(name)}`} className={cx("ci", asTilePill === "tile" && "hov", on && "on")} key={name}>
        {content}
      </Go>
    );
  };

  if (t.cat === "tile") {
    return (
      <div className="cat-tile">
        {showAll && onSelect && (
          <button
            type="button"
            aria-pressed={selectedCat === "ALL"}
            className={cx("ci hov", selectedCat === "ALL" && "on")}
            style={{ background: "transparent", border: 0, textAlign: "center", fontFamily: "inherit", color: "inherit" }}
            onClick={() => onSelect("ALL")}
          >
            <P t={t} k="hero" />
            <b>All items</b>
          </button>
        )}
        {list.slice(0, showAll ? 6 : 6).map((c) => renderItem(c.n, c.k, c.i, "tile"))}
      </div>
    );
  }
  if (t.cat === "pill") {
    return (
      <div className="cat-pill">
        {showAll && onSelect && (
          <button
            type="button"
            aria-pressed={selectedCat === "ALL"}
            className={cx("ci", selectedCat === "ALL" && "on")}
            onClick={() => onSelect("ALL")}
          >
            <P t={t} k="hero" />All
          </button>
        )}
        {list.map((c) => renderItem(c.n, c.k, c.i, "pill"))}
      </div>
    );
  }
  return (
    <div className="cat-round">
      {showAll && onSelect && (
        <button
          type="button"
          aria-pressed={selectedCat === "ALL"}
          className={cx("ci", selectedCat === "ALL" && "on")}
          style={{ background: "transparent", border: 0, textAlign: "center", fontFamily: "inherit", color: "inherit" }}
          onClick={() => onSelect("ALL")}
        >
          <P t={t} k="hero" />
          <b>All</b>
        </button>
      )}
      {list.map((c) => renderItem(c.n, c.k, c.i, "round"))}
    </div>
  );
}

/* ---------- Cart maths (real cart context when available) ---------- */
export const lines = (t) => [[t.menu[0], 2], [t.menu[1], 1], [t.menu[5], 1]];
export const subtotal = (t) => lines(t).reduce((a, [m, q]) => a + m.p * q, 0);
export const total = (t) => { const s = subtotal(t); return s + 3.99 + s * 0.08875 - s * 0.1; };

/** Order summary side card. Uses live StorefrontCartContext when mounted. */
export function Summary({ t, sw, edit, tip, tipPct = 15, promoDiscount = null, cta }) {
  const cart = useOptionalStorefrontCart();
  const mode = cart?.orderType || "delivery";
  const cartLines = cart ? cart.items.map((x) => [x, x.qty]) : [];
  const s = cart ? cart.subtotal : 0;
  const del = cartLines.length > 0 && mode === "delivery" ? Number(t?._live?.deliveryFee ?? 3.99) : 0;
  const disc = promoDiscount != null ? -Math.min(s, Math.abs(Number(promoDiscount))) : 0;
  const taxRate = Number(t?._live?.taxRate ?? 8.875);
  const tax = +(Math.max(0, s + disc) * (taxRate < 1 ? taxRate : taxRate / 100)).toFixed(2);
  const tp = tip && s > 0 ? +(s * (tipPct / 100)).toFixed(2) : 0;
  const tot = Math.max(0, +(s + del + tax + disc + tp).toFixed(2));
  const rows = [
    ["Subtotal", s],
    ...(mode === "delivery" ? [["Delivery fee", del]] : []),
    ["Tax", tax],
    ...(tip ? [[`Tip (${tipPct}%)`, tp]] : []),
    ...(disc < 0 ? [[`Promo ${t.promo?.code || ""}`.trim(), disc]] : []),
  ];

  return (
    <div className="card sf-side">
      <div className="card-h"><h3>Your order</h3><span className="text-sm2 mut">{t.name}</span></div>
      <div className="card-b">
        {sw && (
          <div className="svc-sw mb-4">
            <button type="button" className={mode === "delivery" ? "on" : ""} onClick={() => cart?.setOrderType?.("delivery")}>
              <Icon name="truck" size={16} />Delivery
            </button>
            <button type="button" className={mode === "pickup" ? "on" : ""} onClick={() => cart?.setOrderType?.("pickup")}>
              <Icon name="bag" size={16} />Pickup
            </button>
          </div>
        )}
        {cartLines.length === 0 ? (
          <div className="text-sm2 mut py-4 text-center">Your cart is empty — add dishes from the menu to see your total.</div>
        ) : (
          cartLines.map(([m, q]) => {
            const key = m.lineKey || m._id || m.n;
            return (
              <div className="lrow" key={key}>
                <P t={t} k={m.img} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm2 font-b trunc">{m.n}</div>
                  <div className="text-xs2 mut">{$(m.p)} each</div>
                </div>
                {edit ? (
                  <Qty value={q} min={0} onChange={(nextQ) => cart?.updateQty?.(key, nextQ - q)} />
                ) : (
                  <b className="text-sm2">×{q}</b>
                )}
              </div>
            );
          })
        )}
        <div className="dvd" />
        {rows.map(([k, v]) => (
          <div className="sumrow" key={k}>
            <span className="mut">{k}</span>
            <span className={cx("tnum", v < 0 && "ok-t")}>{$(v)}</span>
          </div>
        ))}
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

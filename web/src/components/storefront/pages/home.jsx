"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Av, Icon, Stars } from "@/components/ui";
import { useToast } from "@/components/ui/interactive";
import Go from "../Go";
import { $, AddBtn, P, Scr, Spice, VegDot } from "../kit";
import { DishCardGo, LiveFavBtn } from "../LiveCartControls";
import { useOptionalStorefrontCart } from "../StorefrontCartContext";

const brandName = (t) => { const w = t.name.split(" "); return <>{w[0]} <em>{w.slice(1).join(" ")}</em></>; };
const em = (txt) => { const w = txt.split(" "); return <>{w.slice(0, -1).join(" ")} <em>{w[w.length - 1]}</em></>; };
const SPICE = ["Mild", "Medium", "Hot", "Extra hot"];

/** Signature dish card. */
function Dish({ t, m, i }) {
  return (
    <DishCardGo item={m} className="ll-dish">
      <div className="pimg">
        <P t={t} k={m.img} style={{ position: "absolute", inset: 0, height: "100%" }} />
        {m.tag && <span className="tagx">{m.tag}</span>}
        <LiveFavBtn
          item={m}
          className="favb absolute right-3 top-3 w-[34px] h-[34px] rounded-full border-0 grid place-items-center text-[#333]"
          style={{ background: "rgba(255,255,255,.92)" }}
          iconSize={16}
        />
      </div>
      <div className="bd">
        <div className="flex items-center gap-2"><VegDot veg={m.veg} /><div className="nm">{m.n}</div></div>
        <div className="ds">{m.d}</div>
        <div className="flex items-center gap-1.5 text-xs2 mut"><Spice n={m.spice || 1} /> {SPICE[(m.spice || 1) - 1]}</div>
        <div className="ft">
          <span className="pr">{$(m.p)}</span>
          <AddBtn item={m} />
        </div>
      </div>
    </DishCardGo>
  );
}

/** Small phone mock-up in the app banner. */
const MiniPhone = ({ t, k, m }) => (
  <div className="ll-ph">
    <div style={{ height: 16 }} />
    <div style={{ padding: "0 7px" }}>
      <div className="flex items-center gap-1" style={{ fontSize: 7, fontWeight: 800 }}>
        <span style={{ width: 12, height: 12, borderRadius: 4, background: t.c.pri, display: "inline-block" }} />{t.name}
      </div>
      <div style={{ marginTop: 5, borderRadius: 7, overflow: "hidden", height: 62 }}><P t={t} k={k} style={{ height: "100%" }} /></div>
      <div className="flex items-center gap-1 mt-1">
        {t.cats.slice(0, 3).map(([, kk], idx) => <span key={`${kk}-${idx}`} style={{ width: 24, height: 24, borderRadius: "50%", overflow: "hidden", display: "inline-block" }}><P t={t} k={kk} style={{ height: "100%" }} /></span>)}
      </div>
      {m && (
        <>
          <div style={{ fontSize: 7, fontWeight: 800, marginTop: 5 }}>{m.n}</div>
          <div style={{ fontSize: 7, color: t.c.pri, fontWeight: 800 }}>{$(m.p)}</div>
        </>
      )}
    </div>
  </div>
);

export function Homepage({ t }) {
  const toast = useToast();
  const catTrackRef = useRef(null);
  const revTrackRef = useRef(null);

  const promoCode = t.promo?.code || "WELCOME15";
  const dish0 = t.menu?.[0]?.n || "our signature plate";
  const dish2 = t.menu?.[2]?.n || t.menu?.[1]?.n || "chef's special";
  const reviews = [
    ["Priya S.", "Verified Diner", `Authentic ${t.cuisine.toLowerCase()} flavours and prompt service. Ordering direct is effortless.`],
    ["Daniel M.", "Regular Guest", `${dish0} and ${dish2} are our weekend go-to dishes — arrived piping hot!`],
    ["Nadia K.", "Table Guest", `Warm hospitality and consistent quality every time we visit ${t.name}.`],
  ];

  const scrollTrack = (ref, delta) => {
    ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  const handleCopyPromo = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(promoCode);
      }
      toast?.(`Promo code ${promoCode} copied to clipboard!`);
    } catch {
      toast?.(`Use promo code: ${promoCode}`);
    }
  };

  return (
    <>
      <section className="ll-hero">
        <div className="bg"><P t={t} k="hero" style={{ height: "100%" }} /></div>
        <div className="sf-in">
          <div className="cnt">
            <Scr className="wel">Welcome to</Scr>
            <div className="brand">{brandName(t)}</div>
            <div className="sub2">{t.cuisine} restaurant</div>
            <span className="ll-badge">{t.badge}</span>
            <p>{t.sub}</p>
            <div className="flex items-center gap-3 flex-wrap mt-2">
              <Go to="menu-landing" className="ll-btn p"><Icon name="bag" size={18} />Order online</Go>
              <Go to="category-listing" className="ll-btn o"><Icon name="book" size={18} />View menu</Go>
            </div>
          </div>
        </div>
        <div className="ll-curve" />
      </section>

      <div className="sf-in">
        <div className="ll-explore">
          <div className="ll-h">Explore our <em>menu</em></div>
          <div className="ll-rail">
            <button type="button" className="ll-arrow" aria-label="Previous" onClick={() => scrollTrack(catTrackRef, -320)}>
              <Icon name="chevL" size={18} />
            </button>
            <div className="trk" ref={catTrackRef}>
              {t.cats.map(([n, k], i) => (
                <Go as="div" to={`category-listing?cat=${encodeURIComponent(n)}`} className="ci" key={n + i}>
                  <P t={t} k={k} />
                  <b>{n}</b>
                </Go>
              ))}
            </div>
            <button type="button" className="ll-arrow" aria-label="Next" onClick={() => scrollTrack(catTrackRef, 320)}>
              <Icon name="chevR" size={18} />
            </button>
          </div>
        </div>

        <div className="ll-app">
          <div className="ll-phones">
            <MiniPhone t={t} k="hero" m={t.menu[0]} />
            <MiniPhone t={t} k="d2" m={t.menu[1] || t.menu[0]} />
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="t1"><Icon name="download" size={26} /> <em>Order direct</em> from {t.name}</div>
            <div style={{ opacity: 0.9 }}>{t.promo?.t || "Unlock exclusive online & mobile rewards on direct orders"}</div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="ll-off">SPECIAL OFFER</span>
              <span style={{ fontWeight: 800 }}>{t.promo?.min || "Apply at checkout"}</span>
            </div>
            <div>
              <button
                type="button"
                onClick={handleCopyPromo}
                className="ll-code cursor-pointer border-0"
                title="Click to copy promo code"
              >
                Use code: <b>{promoCode}</b> <Icon name="copy" size={13} />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <Go to="menu-landing" className="ll-store"><Icon name="bag" size={22} /><div><small>Order direct</small><b>Web Ordering</b></div></Go>
            <Go to="rewards-wallet" className="ll-store"><Icon name="award" size={22} /><div><small>Earn points</small><b>Rewards Wallet</b></div></Go>
          </div>
        </div>

        <div className="ll-sh"><h2>Our {em("Signature Dishes")}</h2><Go to="menu-landing">View full menu <Icon name="arrowR" size={15} /></Go></div>
        <div className="ll-sig">{t.menu.slice(0, 6).map((m, i) => <Dish key={(m._id || m.n) + i} t={t} m={m} i={i} />)}</div>

        <div className="ll-deliv">
          <div className="flex flex-col gap-2">
            <div className="lbl-up" style={{ color: "var(--t-acc)" }}>Order online or dine in</div>
            <div className="td" style={{ fontSize: 38, color: "#fff" }}>Freshly prepared,</div>
            <Scr>Delivered to your door!</Scr>
            <p style={{ opacity: 0.88, maxWidth: 520 }}>
              Enjoy {t.cuisine.toLowerCase()} favourites cooked fresh to order at {t.name} ({t.addr}). Zero third-party markup when you order direct.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <Go to="menu-landing" className="ll-btn w"><Icon name="truck" size={16} /> Order Delivery</Go>
            <Go to="book-a-table" className="ll-btn o"><Icon name="cal" size={16} /> Book a Table</Go>
          </div>
        </div>

        <div className="ll-story">
          <div className="l">
            <Scr style={{ fontSize: 28 }}>Our story</Scr>
            <h3>The essence of <em>{t.cuisine.split(" ")[0]} cooking</em></h3>
            <p className="text-sm2" style={{ color: "var(--t-ink2)", lineHeight: 1.7 }}>{t.sub}</p>
            {[["chef", "Authentic recipes", "Traditional recipes crafted by experienced chefs."], ["sparkle", "Fresh ingredients", "Only the freshest, highest-quality produce."], ["heart", "Warm ambience", "For family, friends & special occasions."]].map(([i, a, b]) => (
              <div className="ll-feat" key={a}><span className="ic2"><Icon name={i} size={17} /></span><div><b>{a}</b><div className="text-xs2 mut">{b}</div></div></div>
            ))}
            <div className="mt-1"><Go to="about-us" className="ll-btn p sm">Read more about us <Icon name="chevR" size={14} /></Go></div>
          </div>
          <div className="m"><P t={t} k="d2" /><div className="ll-years"><b>Fresh</b>Cooked daily<br />to order</div></div>
          <div className="r">
            <Scr style={{ fontSize: 24 }}>Make every occasion special</Scr>
            <h3>Catering &amp; private events</h3>
            <p className="text-sm2" style={{ opacity: 0.88, lineHeight: 1.7 }}>From intimate dinners to grand celebrations, we cater with great food and excellent service.</p>
            <div><Go to="catering" className="ll-btn w sm">Book catering <Icon name="chevR" size={14} /></Go></div>
            <div className="ll-ev">{[["heart", "Weddings"], ["brief", "Corporate events"], ["gift", "Private parties"]].map(([i, a]) => <span key={a}><Icon name={i} size={22} />{a}</span>)}</div>
          </div>
        </div>

        <div className="ll-rev-h"><h2>What our customers say</h2></div>
        <div className="ll-revs">
          <button type="button" className="ll-arrow" aria-label="Previous reviews" onClick={() => scrollTrack(revTrackRef, -320)}>
            <Icon name="chevL" size={18} />
          </button>
          <div className="g" ref={revTrackRef}>
            {reviews.map(([n, c, q]) => (
              <div className="ll-rv" key={n}>
                <Stars n={5} size={15} />
                <p style={{ lineHeight: 1.7, color: "var(--t-ink2)" }}>“{q}”</p>
                <div className="flex items-center gap-2.5"><Av name={n} /><div><b className="text-sm2">{n}</b><div className="text-xs2 mut">{c}</div></div></div>
              </div>
            ))}
          </div>
          <button type="button" className="ll-arrow" aria-label="Next reviews" onClick={() => scrollTrack(revTrackRef, 320)}>
            <Icon name="chevR" size={18} />
          </button>
        </div>

        <div className="ll-strip">
          {[["truck", "Fast delivery", "Quick & reliable to your door"], ["tag", "Best offers", "Direct-order deals every week"], ["shield", "Secure payment", "Encrypted card checkout"], ["life", "Direct support", "Reach our team anytime"]].map(([i, a, b]) => (
            <div key={a}><Icon name={i} size={28} /><div><b>{a}</b><div className="text-xs2 mut">{b}</div></div></div>
          ))}
        </div>
      </div>
    </>
  );
}

function OrderOnlineInner({ t }) {
  const sp = useSearchParams();
  const cart = useOptionalStorefrontCart();
  const catParam = sp.get("cat") || "";
  const allItems = t.menu || [];

  const [selectedCat, setSelectedCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [viewMode, setViewMode] = useState("grid");
  const [localOrderType, setLocalOrderType] = useState("delivery");

  useEffect(() => {
    if (catParam && (t.cats || []).some(([c]) => c === catParam)) {
      setSelectedCat(catParam);
    }
  }, [catParam, t.cats]);

  const orderType = cart?.orderType || localOrderType;
  const switchOrderType = (nextType) => {
    setLocalOrderType(nextType);
    cart?.setOrderType?.(nextType);
  };

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = allItems.filter((m) => {
      if (selectedCat !== "ALL" && m.cat !== selectedCat) return false;
      if (q) {
        const hay = `${m.n || ""} ${m.d || ""} ${m.cat || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (sortBy === "price-asc") list = [...list].sort((a, b) => Number(a.p) - Number(b.p));
    if (sortBy === "price-desc") list = [...list].sort((a, b) => Number(b.p) - Number(a.p));
    return list;
  }, [allItems, selectedCat, search, sortBy]);

  const cartItems = cart?.items || [];
  const cartCount = cart ? cart.totalCount : 0;
  const sub = cart ? cart.subtotal : 0;
  const delFee = cartItems.length > 0 && orderType === "delivery" ? Number(t?._live?.deliveryFee ?? 3.99) : 0;
  const tot = +(sub + delFee).toFixed(2);

  return (
    <>
      <section className="oo-hero">
        <div className="ph2"><P t={t} k="hero" style={{ height: "100%" }} /></div>
        <div className="sf-in">
          <div className="cnt">
            <Scr>Craving something delicious?</Scr>
            <h1>Order online</h1>
            <p style={{ color: "var(--t-ink2)" }}>Enjoy your {t.cuisine.toLowerCase()} favourites delivered hot &amp; fresh, or ready for pickup.</p>
            <div className="oo-svc">
              <button
                type="button"
                className={`o ${orderType === "delivery" ? "on" : ""}`}
                style={{ textAlign: "left" }}
                onClick={() => switchOrderType("delivery")}
              >
                <Icon name="truck" size={24} /><div><b>Delivery</b><small>Set address</small></div>
              </button>
              <button
                type="button"
                className={`o ${orderType === "pickup" ? "on" : ""}`}
                style={{ textAlign: "left" }}
                onClick={() => switchOrderType("pickup")}
              >
                <Icon name="bag" size={24} /><div><b>Pickup</b><small>20 mins</small></div>
              </button>
            </div>
            <Go to="delivery-address" className="flex items-center gap-1.5 text-sm2 font-b mt-1" style={{ color: "var(--t-pri)", letterSpacing: ".06em", textTransform: "uppercase" }}><Icon name="pin" size={15} />Enter address for ETA</Go>
          </div>
        </div>
      </section>
      <div className="sf-in">
        <div className="oo-bar">
          <div className="flex items-center gap-1.5 text-sm2 mut"><Icon name="home" size={15} /> Home <Icon name="chevR" size={12} /> <b style={{ color: "var(--t-ink)" }}>Order online</b></div>
          <div className="ml-auto w-[340px] max-w-full">
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input
                className="inp"
                type="search"
                aria-label="Search dishes"
                placeholder="Search dishes…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
        <div className="oo-cols">
          <aside className="oo-cat">
            <div className="oo-box">
              <div className="hd"><Icon name="grid" size={16} />Categories<span className="cnt2">{t.cats.length}</span></div>
              <div className="oo-cl" role="navigation" aria-label="Filter categories">
                <a
                  role="button"
                  tabIndex={0}
                  className={selectedCat === "ALL" ? "on" : ""}
                  aria-current={selectedCat === "ALL" ? "true" : undefined}
                  onClick={() => setSelectedCat("ALL")}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSelectedCat("ALL"))}
                >
                  <P t={t} k="hero" />All items<span className="n">{allItems.length}</span>
                </a>
                {t.cats.map(([n, k]) => {
                  const cnt = allItems.filter((m) => m.cat === n).length;
                  const on = selectedCat === n;
                  return (
                    <a
                      role="button"
                      tabIndex={0}
                      key={n}
                      className={on ? "on" : ""}
                      aria-current={on ? "true" : undefined}
                      onClick={() => setSelectedCat(n)}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setSelectedCat(n))}
                    >
                      <P t={t} k={k} />{n}<span className="n">{cnt}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </aside>
          <div>
            <div className="oo-mob-cats" role="navigation" aria-label="Menu categories">
              <button
                type="button"
                className={`chip ${selectedCat === "ALL" ? "on" : ""}`}
                onClick={() => setSelectedCat("ALL")}
              >
                All ({allItems.length})
              </button>
              {t.cats.map(([n]) => (
                <button
                  type="button"
                  key={n}
                  className={`chip ${selectedCat === n ? "on" : ""}`}
                  onClick={() => setSelectedCat(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="oo-ah">
              <span className="ic3"><Icon name="utensils" size={22} /></span>
              <div>
                <h2>{selectedCat === "ALL" ? "All items" : selectedCat}</h2>
                <div className="text-xs2 mut">{filteredItems.length} {filteredItems.length === 1 ? "item" : "items"} total</div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <div className="w-[180px]">
                  <select className="sel" aria-label="Sort dishes" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="popular">Sort by: Popular</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                  </select>
                </div>
                <button type="button" className={`btn icon ${viewMode === "grid" ? "primary" : ""}`} aria-label="Grid view" aria-pressed={viewMode === "grid"} onClick={() => setViewMode("grid")}><Icon name="grid" size={17} /></button>
                <button type="button" className={`btn icon ${viewMode === "list" ? "primary" : ""}`} aria-label="List view" aria-pressed={viewMode === "list"} onClick={() => setViewMode("list")}><Icon name="list" size={17} /></button>
              </div>
            </div>
            {filteredItems.length === 0 ? (
              <div className="card">
                <div className="card-b text-center py-10">
                  <b>No dishes found</b>
                  <p className="text-sm2 mut mt-1">Try a different category or clear your search term.</p>
                  <button
                    type="button"
                    className="btn sm primary mt-3"
                    onClick={() => { setSelectedCat("ALL"); setSearch(""); }}
                  >
                    Show all items
                  </button>
                </div>
              </div>
            ) : (
              <div className={`oo-grid ${viewMode === "list" ? "is-list" : ""}`}>
                {filteredItems.map((m, i) => (
                  <DishCardGo item={m} className="oo-it" key={(m._id || m.n) + i}>
                    <div className="pimg">
                      <P t={t} k={m.img} style={{ position: "absolute", inset: 0, height: "100%" }} />
                      <LiveFavBtn item={m} className="favb absolute right-2.5 top-2.5 w-8 h-8 rounded-full border-0 grid place-items-center text-[#333]" style={{ background: "rgba(255,255,255,.92)" }} iconSize={15} />
                    </div>
                    <div className="bd">
                      <div className="flex items-center gap-1.5"><VegDot veg={m.veg} /><div className="nm">{m.n}</div></div>
                      <div className="ds">{m.d}</div>
                      <div className="flex items-center gap-1.5 text-xs2 mut"><Spice n={m.spice || 1} />({SPICE[(m.spice || 1) - 1]})</div>
                      <div className="ft">
                        <span className="pr">{$(m.p)}</span>
                        <div className="flex flex-col items-end gap-0.5">
                          <AddBtn item={m} />
                          <Go
                            to={`modifier-selection?item=${encodeURIComponent(m.n)}`}
                            onClick={(e) => { e.stopPropagation(); cart?.setSelectedDish?.(m); }}
                            className="text-[11px] mut hover:underline"
                          >
                            customisable
                          </Go>
                        </div>
                      </div>
                    </div>
                  </DishCardGo>
                ))}
              </div>
            )}
          </div>
          <aside className="oo-cart">
            <div className="oo-box">
              <div className="hd"><Icon name="bag" size={16} />My order<span className="cnt2">{cartCount} {cartCount === 1 ? "item" : "items"}</span></div>
              <div className="p-4">
                <div className="svc-sw mb-3">
                  <button type="button" className={orderType === "delivery" ? "on" : ""} onClick={() => switchOrderType("delivery")}><Icon name="truck" size={15} />Delivery</button>
                  <button type="button" className={orderType === "pickup" ? "on" : ""} onClick={() => switchOrderType("pickup")}><Icon name="bag" size={15} />Pickup</button>
                </div>
                {cartItems.length === 0 ? (
                  <div className="py-6 text-center">
                    <div className="text-sm2 font-b">Your cart is empty</div>
                    <div className="text-xs2 mut mt-1">Click + Add on any dish to build your order.</div>
                  </div>
                ) : (
                  cartItems.map((m) => {
                    const key = m.lineKey || m._id || m.n;
                    return (
                      <div className="lrow" key={key}>
                        <P t={t} k={m.img} />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm2 font-b trunc">{m.n}</div>
                          <div className="text-xs2 mut">{$(m.p)}</div>
                        </div>
                        <div className="qty">
                          <button type="button" aria-label="Decrease" onClick={() => cart?.updateQty?.(key, -1)}><Icon name="minus" size={15} /></button>
                          <span>{m.qty}</span>
                          <button type="button" aria-label="Increase" onClick={() => cart?.updateQty?.(key, 1)}><Icon name="plus" size={15} /></button>
                        </div>
                      </div>
                    );
                  })
                )}
                <div className="dvd" />
                <div className="sumrow"><span className="mut">Subtotal</span><b>{$(sub)}</b></div>
                {orderType === "delivery" && (
                  <div className="sumrow"><span className="mut">Delivery</span><span>{$(delFee)}</span></div>
                )}
                <div className="sumrow tot"><span>Total</span><span>{$(tot)}</span></div>
                <Go to="cart" className="ll-btn p w-full justify-center mt-3">
                  {cartItems.length > 0 ? "Checkout" : "View cart"} <Icon name="arrowR" size={16} />
                </Go>
              </div>
            </div>
          </aside>
        </div>
        {cartCount > 0 && (
          <div className="oo-mob-cartbar">
            <div>
              <div className="text-xs2 opacity-80">{cartCount} {cartCount === 1 ? "item" : "items"} in cart</div>
              <div className="text-[16px] font-bold">{$(tot)}</div>
            </div>
            <Go to="cart" className="ll-btn w sm">
              View Cart &amp; Checkout <Icon name="arrowR" size={15} />
            </Go>
          </div>
        )}
      </div>
    </>
  );
}

export function OrderOnline({ t }) {
  return (
    <Suspense fallback={<div className="sf-in py-12">Loading menu…</div>}>
      <OrderOnlineInner t={t} />
    </Suspense>
  );
}

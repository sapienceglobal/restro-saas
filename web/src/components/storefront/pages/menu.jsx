"use client";
/* Menu & cart pages: locations, category, search, item, modifiers, combo, cart. */
import { Suspense, useEffect, useMemo, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Badge, Btn, Field, Icon, Kv, MapSvg, Sq, St, Stars } from "@/components/ui";
import { Opts, Qty, Seg, useToast } from "@/components/ui/interactive";
import Go from "../Go";
import { $, Cats, MenuBlock, P, Page, Spice, Summary, Td, VegDot } from "../kit";
import { useOptionalStorefrontCart } from "../StorefrontCartContext";

const GLUTEN_RE = /\b(naan|bread|roti|paratha|samosa|pasta|noodle|ramen|udon|dumpling|momo|bun|burger|pizza|pita|saj|croissant|pastry|phyllo|baklava|bagel|toast|sandwich|taco|flour|wheat|cake|cookie|waffle|pancake)\b/i;

function useStorefrontNav(fallbackThemeId = "masala") {
  const params = useParams();
  const router = useRouter();
  const routeTo = (pageId) =>
    params?.tenant
      ? `/site/${params.tenant}/${pageId}`
      : `/storefront/${params?.theme || fallbackThemeId}/${pageId}`;
  return { router, routeTo };
}

export function LocationSelection({ t }) {
  const toast = useToast();
  const { router, routeTo } = useStorefrontNav(t.id);
  const cart = useOptionalStorefrontCart();
  const [mode, setMode] = useState(cart?.orderType === "delivery" ? "delivery" : "pickup");
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);

  const locations = useMemo(
    () => [
      { branch: "Flagship", addr: t.addr, status: "Open", dist: "0.8 km", ready: "Ready in 20 min", k: "hero" },
      { branch: "Midtown", addr: "330 W 42nd St, New York", status: "Open", dist: "2.6 km", ready: "Ready in 25 min", k: "d2" },
      { branch: "Brooklyn", addr: "1 Main St, Brooklyn", status: "Busy", dist: "5.1 km", ready: "Ready in 40 min", k: "d5" },
      { branch: "Queens", addr: "22-10 Jackson Ave, Queens", status: "Closed", dist: "7.4 km", ready: "Opens tomorrow 11 AM", k: "d7" },
    ],
    [t.addr]
  );

  const visibleLocations = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return locations;
    return locations.filter((l) => `${l.branch} ${l.addr}`.toLowerCase().includes(q));
  }, [locations, query]);

  return (
    <Page t={t} title="Find your nearest kitchen" sub="4 locations across New York · pickup, delivery or dine-in" k="d2">
      <div className="sf-2col">
        <div className="flex flex-col gap-3">
          <div className="svc-sw">
            <button
              type="button"
              className={mode === "delivery" ? "on" : ""}
              onClick={() => { setMode("delivery"); cart?.setOrderType?.("delivery"); }}
            >
              <Icon name="truck" size={16} />Delivery
            </button>
            <button
              type="button"
              className={mode === "pickup" ? "on" : ""}
              onClick={() => { setMode("pickup"); cart?.setOrderType?.("pickup"); }}
            >
              <Icon name="bag" size={16} />Pickup
            </button>
          </div>
          <div className="inp-ic">
            <Icon name="search" size={17} />
            <input
              className="inp"
              type="search"
              placeholder="Search city, ZIP or neighbourhood"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="btn ghost sm self-start"
            onClick={() => {
              setSelectedIdx(0);
              toast?.(`Nearest open kitchen selected: ${t.name} · Flagship`);
            }}
          >
            <Icon name="target" size={15} />Use my location
          </button>
          {visibleLocations.map((loc, i) => {
            const on = selectedIdx === i;
            return (
              <div
                key={loc.addr}
                role="button"
                tabIndex={0}
                className={`card hov overflow-hidden cursor-pointer ${on ? "sel" : ""}`}
                onClick={() => {
                  setSelectedIdx(i);
                  toast?.(`Selected ${t.name} · ${loc.branch}`);
                  router.push(routeTo("menu-landing"));
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIdx(i);
                    router.push(routeTo("menu-landing"));
                  }
                }}
              >
                <div className="flex">
                  <P t={t} k={loc.k} style={{ width: 120, alignSelf: "stretch" }} />
                  <div className="card-b flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2"><b>{t.name} · {loc.branch}</b><St>{loc.status}</St></div>
                    <div className="text-sm2 mut mt-1">{loc.addr}</div>
                    <div className="flex items-center justify-between mt-3 text-sm2"><span><Icon name="clock" size={14} /> {loc.ready}</span><span className="mut">{loc.dist}</span></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="card overflow-hidden sticky top-24">
          <MapSvg h={560} pins={[{ x: 150, y: 120, t: "Flagship", big: 1, c: t.c.pri }, { x: 250, y: 190, t: "Midtown", c: t.c.pri }, { x: 330, y: 60, t: "Brooklyn", c: t.c.pri }, { x: 80, y: 70, t: "Queens", c: "#9AA4AE" }]} />
        </div>
      </div>
    </Page>
  );
}

function CategoryListingInner({ t }) {
  const sp = useSearchParams();
  const catParam = sp.get("cat") || "";
  const allItems = t.menu || [];

  const [selectedCat, setSelectedCat] = useState("ALL");
  const [dietaryFilters, setDietaryFilters] = useState([]);
  const [sortBy, setSortBy] = useState("recommended");

  useEffect(() => {
    if (catParam && (t.cats || []).some(([name]) => name === catParam)) {
      setSelectedCat(catParam);
    } else if (!catParam) {
      setSelectedCat("ALL");
    }
  }, [catParam, t.cats]);

  const filterLabels = ["Vegetarian", "Spicy", "Gluten-free", "Under $15"];

  const toggleFilter = (label) => {
    setDietaryFilters((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const filteredItems = useMemo(() => {
    let list = allItems.filter((item) => {
      if (selectedCat !== "ALL" && item.cat !== selectedCat) return false;
      if (dietaryFilters.includes("Vegetarian") && !item.veg) return false;
      if (dietaryFilters.includes("Spicy") && (item.spice || 0) < 2) return false;
      if (dietaryFilters.includes("Gluten-free") && GLUTEN_RE.test(`${item.n || ""} ${item.d || ""} ${item.cat || ""}`)) return false;
      if (dietaryFilters.includes("Under $15") && Number(item.p) >= 15) return false;
      return true;
    });

    if (sortBy === "price-asc") list = [...list].sort((a, b) => Number(a.p) - Number(b.p));
    if (sortBy === "price-desc") list = [...list].sort((a, b) => Number(b.p) - Number(a.p));
    if (sortBy === "popular") {
      list = [...list].sort((a, b) => (b.tag ? 1 : 0) - (a.tag ? 1 : 0));
    }
    return list;
  }, [allItems, selectedCat, dietaryFilters, sortBy]);

  const activeCatPair = (t.cats || []).find(([n]) => n === selectedCat);
  const heroK = activeCatPair ? activeCatPair[1] : (t.cats?.[0]?.[1] || "hero");
  const titleText = selectedCat === "ALL" ? "Full Menu" : selectedCat;
  const subText = selectedCat === "ALL"
    ? `Hand-picked ${t.cuisine.toLowerCase()} dishes from our kitchen · ${filteredItems.length} ${filteredItems.length === 1 ? "item" : "items"}`
    : `Hand-picked ${selectedCat.toLowerCase()} from our kitchen · ${filteredItems.length} ${filteredItems.length === 1 ? "item" : "items"}`;

  return (
    <Page t={t} title={titleText} sub={subText} k={heroK} back="menu-landing">
      <Cats t={t} showAll selectedCat={selectedCat} onSelect={(cat) => setSelectedCat(cat)} />
      <div className="flex items-center gap-2 flex-wrap mt-6 mb-5">
        <div className="chips" role="group" aria-label="Filter dishes">
          <button
            type="button"
            className={`chip ${dietaryFilters.length === 0 ? "on" : ""}`}
            aria-pressed={dietaryFilters.length === 0}
            onClick={() => setDietaryFilters([])}
          >
            All
          </button>
          {filterLabels.map((label) => {
            const on = dietaryFilters.includes(label);
            return (
              <button
                type="button"
                key={label}
                className={`chip ${on ? "on" : ""}`}
                aria-pressed={on}
                onClick={() => toggleFilter(label)}
              >
                {label}
              </button>
            );
          })}
        </div>
        <div className="ml-auto">
          <select className="sel" aria-label="Sort menu items" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="recommended">Recommended</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="popular">Most popular</option>
          </select>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="card">
          <div className="card-b text-center py-10">
            <b>No dishes match these filters</b>
            <p className="text-sm2 mut mt-1">Try switching categories or clearing dietary filters.</p>
            <button
              type="button"
              className="btn sm primary mt-3"
              onClick={() => { setSelectedCat("ALL"); setDietaryFilters([]); setSortBy("recommended"); }}
            >
              Reset all filters
            </button>
          </div>
        </div>
      ) : (
        <MenuBlock t={t} items={filteredItems} />
      )}
    </Page>
  );
}

export function CategoryListing({ t }) {
  return (
    <Suspense fallback={<div className="sf-in py-12">Loading menu…</div>}>
      <CategoryListingInner t={t} />
    </Suspense>
  );
}

function SearchResultsInner({ t }) {
  const sp = useSearchParams();
  const initialQ = sp.get("q") || "";
  const [query, setQuery] = useState(initialQ);
  const allItems = t.menu || [];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter((m) =>
      `${m.n || ""} ${m.d || ""} ${m.cat || ""}`.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  return (
    <Page t={t}>
      <div style={{ maxWidth: 680 }}>
        <div className="inp-ic">
          <Icon name="search" size={17} />
          <input
            className="inp lg"
            type="search"
            aria-label="Search dishes"
            placeholder={`Search dishes at ${t.name}…`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-3 flex-wrap text-sm2 mut">
        Try:
        {allItems.slice(0, 5).map((m) => (
          <button
            type="button"
            key={m.n}
            className="tag cursor-pointer border-0"
            onClick={() => setQuery(m.n.split(" ")[0])}
          >
            {m.n.toLowerCase()}
          </button>
        ))}
        {query && (
          <button type="button" className="btn xs ghost" onClick={() => setQuery("")}>
            Clear
          </button>
        )}
      </div>
      <Td size={26} className="mt-8 mb-4">
        {query.trim()
          ? `${results.length} ${results.length === 1 ? "result" : "results"} for “${query.trim()}”`
          : `All ${results.length} dishes`}
      </Td>
      {results.length > 0 ? (
        <MenuBlock t={t} items={results} />
      ) : (
        <div className="card">
          <div className="card-b text-center py-8">
            <b>No dishes matched “{query.trim()}”</b>
            <div className="mt-3"><button type="button" className="btn sm primary" onClick={() => setQuery("")}>Show all dishes</button></div>
          </div>
        </div>
      )}
      <div className="card mt-6">
        <div className="card-b flex items-center gap-3">
          <Sq icon="info" tone="n" />
          <div>
            <b>Looking for more options?</b>
            <div className="text-sm2 mut">Browse by course or switch pickup kitchen anytime. <Go to="category-listing" className="underline">Browse full menu</Go></div>
          </div>
        </div>
      </div>
    </Page>
  );
}

export function SearchResults({ t }) {
  return (
    <Suspense fallback={<div className="sf-in py-12">Loading search…</div>}>
      <SearchResultsInner t={t} />
    </Suspense>
  );
}

function ItemDetailsInner({ t }) {
  const sp = useSearchParams();
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const itemParam = sp.get("item") || "";
  const m = (itemParam && t.menu.find((x) => x.n === itemParam)) || cart?.selectedDish || t.menu[0];
  const [qty, setQty] = useState(1);

  return (
    <Page t={t}>
      <div className="mb-4">
        <Go to="menu-landing" className="btn sm"><Icon name="arrowL" size={15} /> Back to menu</Go>
      </div>
      <div className="sf-2col even" style={{ gap: 48 }}>
        <P t={t} k={m.img} style={{ height: 520, borderRadius: "calc(var(--t-r) * 1.5)" }} />
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 flex-wrap">{m.tag && <span className="badge pri nd">{m.tag}</span>}<VegDot veg={m.veg} /><Spice n={m.spice || 1} /></div>
          <Td size="clamp(30px, 9cqi, 48px)">{m.n}</Td>
          <div className="flex items-center gap-3 text-sm2 mut"><Stars n={5} size={13} /> 4.9 (312) · 640 kcal · Serves 1</div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--t-ink2)" }}>{m.d}. Cooked to order and finished just before it leaves the pass.</p>
          <Td size={40} className="mt-2" style={{ color: "var(--t-pri)" }}>{$(m.p * qty)}</Td>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <Qty value={qty} min={1} onChange={setQty} className="lg" />
            <button
              type="button"
              className="btn primary lg flex-1"
              onClick={() => {
                if (cart?.addItem) {
                  cart.addItem(m, { qty });
                } else {
                  toast?.(`Added ${qty} × ${m.n}`);
                }
              }}
            >
              <Icon name="cart" size={17} /><span>Add to cart · {$(m.p * qty)}</span>
            </button>
            <Go
              as="button"
              to={`modifier-selection?item=${encodeURIComponent(m.n)}`}
              className="btn lg"
              onClick={() => cart?.setSelectedDish?.(m)}
            >
              <Icon name="sliders" size={17} /><span>Customise</span>
            </Go>
          </div>
          <div className="dvd" />
          <Kv pairs={[["Allergens", "Dairy · may contain nuts"], ["Dietary", m.veg ? "Vegetarian · freshly prepared" : "Chef signature · freshly prepared"], ["Prep time", "15–20 min"]]} />
          <div className="grid grid-cols-4 gap-4 mt-2">
            {[["640", "kcal"], ["38 g", "protein"], ["52 g", "carbs"], ["24 g", "fat"]].map(([a, b]) => <div key={b} className="card text-center p-3"><b>{a}</b><div className="text-xs2 mut">{b}</div></div>)}
          </div>
        </div>
      </div>
      <Td size={30} className="mt-8 mb-4">Pairs well with</Td>
      <MenuBlock t={t} items={t.menu.filter((x) => x.n !== m.n).slice(0, 4)} />
    </Page>
  );
}

export function ItemDetails({ t }) {
  return (
    <Suspense fallback={<div className="sf-in py-12">Loading dish…</div>}>
      <ItemDetailsInner t={t} />
    </Suspense>
  );
}

function ModifierSelectionInner({ t }) {
  const sp = useSearchParams();
  const cart = useOptionalStorefrontCart();
  const { router, routeTo } = useStorefrontNav(t.id);
  const itemParam = sp.get("item") || "";
  const m = (itemParam && t.menu.find((x) => x.n === itemParam)) || cart?.selectedDish || t.menu[0];

  const sizes = [
    { name: "Regular", add: 0 },
    { name: "Large", add: 4 },
    { name: "Family (serves 3)", add: 14 },
  ];
  const spiceLevels = ["Mild", "Medium", "Hot", "Extra hot"];
  const extrasOptions = t.menu.filter((x) => x.n !== m.n).slice(0, 3);

  const [sizeIdx, setSizeIdx] = useState(0);
  const [spiceIdx, setSpiceIdx] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);

  const chosenSize = sizes[sizeIdx] || sizes[0];
  const extrasSum = selectedExtras.reduce((sum, ex) => sum + Number(ex.p || 0), 0);
  const unitPrice = Number(m.p) + chosenSize.add;
  const lineTotal = +((unitPrice + extrasSum) * qty).toFixed(2);

  const toggleExtra = (item) => {
    setSelectedExtras((prev) =>
      prev.some((x) => x.n === item.n)
        ? prev.filter((x) => x.n !== item.n)
        : [...prev, item]
    );
  };

  const handleAdd = () => {
    cart?.addItem?.(m, {
      qty,
      selectedSize: { name: chosenSize.name, price: unitPrice },
      selectedSpiceLevel: spiceLevels[spiceIdx],
      addOns: selectedExtras.map((x) => ({ name: x.n, price: Number(x.p) })),
      specialInstructions: note.trim(),
    });
    router.push(routeTo("cart"));
  };

  return (
    <Page t={t}>
      <div className="mb-4">
        <Go to={`item-details?item=${encodeURIComponent(m.n)}`} className="btn sm"><Icon name="arrowL" size={15} /> Back to {m.n}</Go>
      </div>
      <div className="sf-2col even" style={{ gap: 40 }}>
        <div>
          <P t={t} k={m.img} style={{ height: 420, borderRadius: "var(--t-r)" }} />
          <Td size={38} className="mt-4">{m.n}</Td>
          <p className="mut mt-2">{m.d}</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Portion size</h3><div className="sub">Required · choose 1</div></div><Badge tone="ok">Required</Badge></div>
            <div className="card-b">
              {sizes.map((s, idx) => (
                <label className="srow cursor-pointer" key={s.name}>
                  <input type="radio" name="size" checked={sizeIdx === idx} onChange={() => setSizeIdx(idx)} />
                  <span>{s.name}</span>
                  <span className="ml-auto mut">{s.add ? "+" + $(s.add) : "Included"}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Spice level</h3><div className="sub">Choose 1</div></div></div>
            <div className="card-b"><Seg options={spiceLevels} value={spiceIdx} onChange={(idx) => setSpiceIdx(idx)} full /></div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Add extras</h3><div className="sub">Optional sides &amp; pairings</div></div></div>
            <div className="card-b">
              {extrasOptions.map((x) => {
                const checked = selectedExtras.some((e) => e.n === x.n);
                return (
                  <label className="srow cursor-pointer" key={x.n}>
                    <input type="checkbox" checked={checked} onChange={() => toggleExtra(x)} />
                    <P t={t} k={x.img} style={{ width: 44, height: 44, borderRadius: 10 }} />
                    <span className="flex-1 text-sm2 font-b">{x.n}</span>
                    <span className="mut">+{$(x.p)}</span>
                  </label>
                );
              })}
            </div>
          </div>
          <Field label="Note for the kitchen">
            <textarea
              className="ta"
              placeholder="e.g. no onions, sauce on the side"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </Field>
          <div className="card sticky bottom-4 p-3" style={{ boxShadow: "0 20px 50px rgba(0,0,0,.18)" }}>
            <div className="flex items-center gap-3">
              <Qty value={qty} min={1} onChange={setQty} className="lg" />
              <button type="button" className="btn primary lg flex-1 justify-center" onClick={handleAdd}>
                <span>Add to order · {$(lineTotal)}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}

export function ModifierSelection({ t }) {
  return (
    <Suspense fallback={<div className="sf-in py-12">Loading modifiers…</div>}>
      <ModifierSelectionInner t={t} />
    </Suspense>
  );
}

export function ComboBuilder({ t }) {
  const cart = useOptionalStorefrontCart();
  const { router, routeTo } = useStorefrontNav(t.id);
  const steps = [
    ["Choose your main", [0, 1]],
    ["Add a side", [2, Math.min(4, t.menu.length - 1)]],
    ["Pick a drink", [Math.min(5, t.menu.length - 1), Math.min(7, t.menu.length - 1)]],
  ];
  const [picks, setPicks] = useState([0, 0, -1]);

  const mainItem = t.menu[steps[0][1][picks[0]]] || t.menu[0];
  const sideItem = t.menu[steps[1][1][picks[1]]] || t.menu[1];
  const drinkItem = picks[2] >= 0 ? t.menu[steps[2][1][picks[2]]] : null;
  const comboPrice = +(24.95 + (picks[0] ? 2 : 0) + (picks[1] ? 2 : 0) + (picks[2] > 0 ? 2 : 0)).toFixed(2);

  const handleAddCombo = () => {
    if (!drinkItem) return;
    cart?.addItem?.(
      { _id: `combo_${mainItem.n}_${sideItem.n}_${drinkItem.n}`, n: "The Feast Combo", p: comboPrice, img: mainItem.img || "hero" },
      { qty: 1, specialInstructions: `${mainItem.n} · ${sideItem.n} · ${drinkItem.n}` }
    );
    router.push(routeTo("cart"));
  };

  return (
    <Page t={t} title="Build your combo" sub="Main + side + drink, priced together" k="d3" back="menu-landing">
      <div className="sf-2col">
        <div className="flex flex-col gap-4">
          {steps.map(([s, ids], si) => (
            <div className="card" key={s}>
              <div className="card-h">
                <h3 className="flex items-center gap-2"><span className="mono-logo" style={{ width: 28, height: 28, fontSize: 14 }}>{si + 1}</span>{s}</h3>
                {picks[si] >= 0 ? <Badge tone="ok">Selected</Badge> : <Badge tone="bad" className="nd">Required</Badge>}
              </div>
              <div className="card-b">
                <Opts
                  className="grid grid-cols-2 gap-4 mob:grid-cols-1"
                  value={picks[si]}
                  onChange={(idx) => setPicks((prev) => prev.map((v, i) => (i === si ? idx : v)))}
                  optStyle={{ padding: 10 }}
                >
                  {ids.map((i, k) => {
                    const item = t.menu[i] || t.menu[0];
                    return (
                      <div key={`${i}-${k}`}>
                        <P t={t} k={item.img} style={{ height: 120, borderRadius: "var(--t-rs)" }} />
                        <div className="text-sm2 font-b mt-2">{item.n}</div>
                        <div className="text-xs2 mut">{k ? "+" + $(2) : "Included"}</div>
                      </div>
                    );
                  })}
                </Opts>
              </div>
            </div>
          ))}
        </div>
        <div className="card sf-side">
          <div className="card-b">
            <P t={t} k="hero" style={{ height: 180, borderRadius: "var(--t-rs)" }} />
            <Td size={28} className="mt-4">The Feast Combo</Td>
            <div className="text-sm2 ok-t font-b">Bundle savings included</div>
            <div className="dvd" />
            <Kv pairs={[
              ["Main", mainItem.n],
              ["Side", sideItem.n],
              ["Drink", drinkItem ? drinkItem.n : <span key="d" className="bad-t">Not selected</span>],
            ]} />
            <div className="mt-4">
              <Btn kind={`primary lg btn-block ${drinkItem ? "" : "disabled"}`} onClick={handleAddCombo}>
                Add combo · {$(comboPrice)}
              </Btn>
            </div>
            {!drinkItem && <div className="text-xs2 mut text-center mt-2">Pick a drink to continue</div>}
          </div>
        </div>
      </div>
    </Page>
  );
}

export function Cart({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");

  const cartItems = cart?.items || [];
  const totalCount = cart?.totalCount || 0;
  const sub = cart?.subtotal || 0;
  const expectedCode = String(t.promo?.code || "WELCOME15").toUpperCase();

  const applyPromo = (e) => {
    e.preventDefault();
    setPromoError("");
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setPromoError("Enter a promo code first.");
      return;
    }
    if (code === expectedCode || code === "SAVE10" || code === "WELCOME15") {
      setAppliedPromo(code);
      toast?.(`Promo ${code} applied (10% off)`);
    } else {
      setPromoError(`Code "${code}" not recognized. Try ${expectedCode}.`);
    }
  };

  return (
    <Page
      t={t}
      title="Your cart"
      sub={totalCount > 0 ? `${totalCount} ${totalCount === 1 ? "item" : "items"} from ${t.name}` : `Ready to order from ${t.name}`}
      k="d1"
    >
      <div className="sf-2col">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h">
              <h3>{totalCount} {totalCount === 1 ? "item" : "items"}</h3>
              {cartItems.length > 0 && (
                <button
                  type="button"
                  className="text-sm2 bad-t cursor-pointer bg-transparent border-0 flex items-center gap-1"
                  onClick={() => {
                    cart?.clearCart?.();
                    setAppliedPromo(null);
                    toast?.("Cart cleared");
                  }}
                >
                  <Icon name="trash" size={14} /> Clear cart
                </button>
              )}
            </div>
            <div className="card-b">
              {cartItems.length === 0 ? (
                <div className="text-center py-8">
                  <b>Your cart is currently empty</b>
                  <p className="text-sm2 mut mt-1">Browse the menu and add dishes to place your order.</p>
                  <div className="mt-4">
                    <Go as="button" to="menu-landing" className="btn primary lg">Browse menu</Go>
                  </div>
                </div>
              ) : (
                cartItems.map((m) => {
                  const key = m.lineKey || m._id || m.n;
                  const metaParts = [
                    m.selectedSize?.name || "Regular",
                    m.selectedSpiceLevel || "Standard",
                    ...(m.addOns?.length ? m.addOns.map((a) => `+ ${a.name}`) : []),
                  ];
                  return (
                    <div className="lrow" key={key}>
                      <P t={t} k={m.img} style={{ width: 84, height: 84 }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5"><VegDot veg={m.veg} /><b>{m.n}</b></div>
                        <div className="text-sm2 mut">{metaParts.join(" · ")}</div>
                        <Go
                          to={`modifier-selection?item=${encodeURIComponent(m.n)}`}
                          onClick={() => cart?.setSelectedDish?.(m)}
                          className="text-sm2 pri-c"
                        >
                          Customise
                        </Go>
                      </div>
                      <div className="flex flex-col gap-2 items-end">
                        <b className="tnum">{$(m.p * m.qty)}</b>
                        <Qty value={m.qty} min={0} onChange={(nextQ) => cart?.updateQty?.(key, nextQ - m.qty)} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="card">
            <div className="card-h"><h3>Complete your meal</h3></div>
            <div className="card-b">
              <div className="grid grid-cols-3 gap-4 tab:grid-cols-2 mob:grid-cols-1">
                {t.menu.slice(Math.max(0, t.menu.length - 3)).map((m) => (
                  <div className="flex items-center gap-2.5" key={m.n}>
                    <P t={t} k={m.img} style={{ width: 56, height: 56, borderRadius: 12 }} />
                    <div className="flex-1 min-w-0"><div className="text-sm2 font-b trunc">{m.n}</div><div className="text-xs2 mut">{$(m.p)}</div></div>
                    <button
                      type="button"
                      className="addb"
                      style={{ width: 32, height: 32 }}
                      aria-label={`Add ${m.n}`}
                      onClick={() => cart?.addItem?.(m)}
                    >
                      <Icon name="plus" size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-b">
              <form onSubmit={applyPromo} className="flex items-center gap-2 flex-wrap">
                <div className="flex-1 min-w-[200px]">
                  <div className="inp-ic">
                    <Icon name="tag" size={17} />
                    <input
                      className="inp"
                      placeholder={`Promo code (e.g. ${expectedCode})`}
                      value={promoInput}
                      onChange={(e) => { setPromoInput(e.target.value); setPromoError(""); }}
                    />
                  </div>
                </div>
                {appliedPromo ? (
                  <Btn kind="soft" icon="check" onClick={() => { setAppliedPromo(null); setPromoInput(""); }}>Applied ({appliedPromo}) ×</Btn>
                ) : (
                  <button type="submit" className="btn primary">Apply</button>
                )}
              </form>
              {promoError && <div className="text-xs2 bad-t mt-2">{promoError}</div>}
            </div>
          </div>
        </div>

        <Summary
          t={t}
          sw
          promoDiscount={appliedPromo ? +(sub * 0.1).toFixed(2) : null}
          cta={
            <>
              <Go as="button" to={cartItems.length > 0 ? "checkout" : "menu-landing"} className="btn primary lg btn-block">
                <Icon name="arrowR" size={17} /><span>{cartItems.length > 0 ? "Proceed to checkout" : "Add dishes first"}</span>
              </Go>
              {cartItems.length > 0 && (
                <div className="mt-2">
                  <Go as="button" to="guest-checkout" className="btn ghost btn-block"><span>Checkout as guest</span></Go>
                </div>
              )}
            </>
          }
        />
      </div>
    </Page>
  );
}

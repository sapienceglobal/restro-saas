/* Menu & cart pages: locations, category, search, item, modifiers, combo, cart. */
import { Alert, Badge, Btn, Field, Icon, InpIcon, Kv, MapSvg, Rd, Search, Sel, Sq, St, Stars, Ta, Ck } from "@/components/ui";
import { Chips, Opts, Qty, Seg, ToastOn } from "@/components/ui/interactive";
import Go from "../Go";
import { $, Cats, lines, MenuBlock, P, Page, Spice, Summary, Td, VegDot } from "../kit";

export function LocationSelection({ t }) {
  const L = [[t.addr, "Open", "0.8 km", "Ready in 20 min"], ["330 W 42nd St, New York", "Open", "2.6 km", "Ready in 25 min"], ["1 Main St, Brooklyn", "Busy", "5.1 km", "Ready in 40 min"], ["22-10 Jackson Ave, Queens", "Closed", "7.4 km", "Opens tomorrow 11 AM"]];
  return (
    <Page t={t} title="Find your nearest kitchen" sub="4 locations across New York · pickup, delivery or dine-in" k="d2">
      <div className="sf-2col">
        <div className="flex flex-col gap-3">
          <div className="svc-sw"><button type="button"><Icon name="truck" size={16} />Delivery</button><button type="button" className="on"><Icon name="bag" size={16} />Pickup</button></div>
          <Search placeholder="Search city, ZIP or neighbourhood" />
          <button type="button" className="btn ghost sm self-start"><Icon name="target" size={15} />Use my location</button>
          {L.map(([a, s, d, r], i) => (
            <Go as="div" to="menu-landing" key={a} className={`card hov overflow-hidden ${i ? "" : "sel"}`}>
              <div className="flex">
                <P t={t} k={["hero", "d2", "d5", "d7"][i]} style={{ width: 120, alignSelf: "stretch" }} />
                <div className="card-b flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2"><b>{t.name} · {["Flagship", "Midtown", "Brooklyn", "Queens"][i]}</b><St>{s}</St></div>
                  <div className="text-sm2 mut mt-1">{a}</div>
                  <div className="flex items-center justify-between mt-3 text-sm2"><span><Icon name="clock" size={14} /> {r}</span><span className="mut">{d}</span></div>
                </div>
              </div>
            </Go>
          ))}
        </div>
        <div className="card overflow-hidden sticky top-24">
          <MapSvg h={560} pins={[{ x: 150, y: 120, t: "Flagship", big: 1, c: t.c.pri }, { x: 250, y: 190, t: "Midtown", c: t.c.pri }, { x: 330, y: 60, t: "Brooklyn", c: t.c.pri }, { x: 80, y: 70, t: "Queens", c: "#9AA4AE" }]} />
        </div>
      </div>
    </Page>
  );
}

export function CategoryListing({ t }) {
  return (
    <Page t={t} title={t.cats[1][0]} sub={`Hand-picked ${t.cats[1][0].toLowerCase()} from our kitchen · ${t.menu.length} items`} k={t.cats[1][1]} back="menu-landing">
      <Cats t={t} active={1} />
      <div className="flex items-center gap-2 flex-wrap mt-6 mb-5">
        <Chips options={["All", "Vegetarian", "Spicy", "Gluten-free", "Under $15"]} multi />
        <div className="ml-auto"><Sel options={["Recommended", "Price: low to high", "Most popular"]} /></div>
      </div>
      <MenuBlock t={t} items={[...t.menu].reverse()} />
    </Page>
  );
}

export function SearchResults({ t }) {
  const q = t.menu[1].n.split(" ")[0].toLowerCase();
  return (
    <Page t={t}>
      <div style={{ maxWidth: 680 }}><InpIcon icon="search" value={q} inputClass="lg" /></div>
      <div className="flex items-center gap-2 mt-3 flex-wrap text-sm2 mut">Try: {t.menu.slice(2, 6).map((m) => <span key={m.n} className="tag">{m.n.toLowerCase()}</span>)}</div>
      <Td size={26} className="mt-8 mb-4">2 results for “{q}”</Td>
      <MenuBlock t={t} items={[t.menu[1], t.menu[4]]} />
      <div className="card mt-6">
        <div className="card-b flex items-center gap-3">
          <Sq icon="info" tone="n" />
          <div><b>Can’t find it?</b><div className="text-sm2 mut">Some items may be sold out at this location right now. <a>Search all locations</a></div></div>
        </div>
      </div>
    </Page>
  );
}

export function ItemDetails({ t }) {
  const m = t.menu[0];
  return (
    <Page t={t}>
      <div className="sf-2col even" style={{ gap: 48 }}>
        <P t={t} k={m.img} style={{ height: 520, borderRadius: "calc(var(--t-r) * 1.5)" }} />
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 flex-wrap">{m.tag && <span className="badge pri nd">{m.tag}</span>}<VegDot veg={m.veg} /><Spice n={m.spice || 1} /></div>
          <Td size="clamp(30px, 9cqi, 48px)">{m.n}</Td>
          <div className="flex items-center gap-3 text-sm2 mut"><Stars n={5} size={13} /> 4.9 (312) · 640 kcal · Serves 1</div>
          <p style={{ fontSize: 17, lineHeight: 1.7, color: "var(--t-ink2)" }}>{m.d}. Cooked to order and finished just before it leaves the pass.</p>
          <Td size={40} className="mt-2" style={{ color: "var(--t-pri)" }}>{$(m.p)}</Td>
          <div className="flex items-center gap-3 mt-2"><Qty n={1} className="lg" /><Go as="button" to="modifier-selection" className="btn primary lg flex-1"><Icon name="plus" size={17} /><span>Customize &amp; add</span></Go></div>
          <div className="dvd" />
          <Kv pairs={[["Allergens", "Dairy · may contain nuts"], ["Dietary", m.veg ? "Vegetarian · Gluten-free" : "Contains meat · Halal"], ["Prep time", "15–20 min"]]} />
          <div className="grid grid-cols-4 gap-4 mt-2">
            {[["640", "kcal"], ["38 g", "protein"], ["52 g", "carbs"], ["24 g", "fat"]].map(([a, b]) => <div key={b} className="card text-center p-3"><b>{a}</b><div className="text-xs2 mut">{b}</div></div>)}
          </div>
        </div>
      </div>
      <Td size={30} className="mt-8 mb-4">Pairs well with</Td>
      <MenuBlock t={t} items={t.menu.slice(2, 6)} />
    </Page>
  );
}

export function ModifierSelection({ t }) {
  const m = t.menu[1];
  return (
    <Page t={t}>
      <div className="sf-2col even" style={{ gap: 40 }}>
        <div>
          <P t={t} k={m.img} style={{ height: 420, borderRadius: "var(--t-r)" }} />
          <Td size={38} className="mt-4">{m.n}</Td>
          <p className="mut mt-2">{m.d}</p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="err-sum"><Icon name="alert" size={15} /> <b>Choose a portion size to continue</b></div>
          <div className="card" style={{ borderColor: "var(--bad)" }}>
            <div className="card-h"><div><h3>Portion size</h3><div className="sub" style={{ color: "var(--bad)" }}>Required · choose 1</div></div><Badge tone="bad" className="nd">Required</Badge></div>
            <div className="card-b">{[["Regular", 0], ["Large", 4], ["Family (serves 3)", 14]].map(([n, p]) => <label className="srow" key={n}><Rd name="size">{n}</Rd><span className="ml-auto mut">{p ? "+" + $(p) : ""}</span></label>)}</div>
          </div>
          <div className="card"><div className="card-h"><div><h3>Spice level</h3><div className="sub">Choose 1</div></div></div><div className="card-b"><Seg options={["Mild", "Medium", "Hot", "Extra hot"]} active={1} full /></div></div>
          <div className="card">
            <div className="card-h"><div><h3>Add extras</h3><div className="sub">Up to 3</div></div></div>
            <div className="card-b">
              {t.menu.slice(2, 5).map((x, i) => (
                <label className="srow" key={x.n}><Ck on={i === 0} /><P t={t} k={x.img} style={{ width: 44, height: 44, borderRadius: 10 }} /><span className="flex-1 text-sm2 font-b">{x.n}</span><span className="mut">+{$(x.p)}</span></label>
              ))}
            </div>
          </div>
          <Field label="Note for the kitchen"><Ta placeholder="e.g. no onions, sauce on the side" rows={2} /></Field>
          <div className="card sticky bottom-4 p-3" style={{ boxShadow: "0 20px 50px rgba(0,0,0,.18)" }}>
            <div className="flex items-center gap-3"><Qty n={1} className="lg" /><Go as="button" to="cart" className="btn primary lg flex-1"><span>Add to order · {$(m.p + t.menu[2].p)}</span></Go></div>
          </div>
        </div>
      </div>
    </Page>
  );
}

export function ComboBuilder({ t }) {
  const steps = [["Choose your main", [0, 1]], ["Add a side", [2, 4]], ["Pick a drink", [5, 7]]];
  return (
    <Page t={t} title="Build your combo" sub="Main + side + drink, priced together" k="d3" back="menu-landing">
      <div className="sf-2col">
        <div className="flex flex-col gap-4">
          {steps.map(([s, ids], si) => (
            <div className="card" key={s}>
              <div className="card-h">
                <h3 className="flex items-center gap-2"><span className="mono-logo" style={{ width: 28, height: 28, fontSize: 14 }}>{si + 1}</span>{s}</h3>
                {si < 2 ? <Badge tone="ok">Selected</Badge> : <Badge tone="bad" className="nd">Required</Badge>}
              </div>
              <div className="card-b">
                <Opts className="grid grid-cols-2 gap-4 mob:grid-cols-1" active={si < 2 ? 0 : -1} optStyle={{ padding: 10 }}>
                  {ids.map((i, k) => {
                    const m = t.menu[i];
                    return <div key={i}><P t={t} k={m.img} style={{ height: 120, borderRadius: "var(--t-rs)" }} /><div className="text-sm2 font-b mt-2">{m.n}</div><div className="text-xs2 mut">{k ? "+" + $(2) : "Included"}</div></div>;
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
            <div className="text-sm2 ok-t font-b">You save $6.50</div>
            <div className="dvd" />
            <Kv pairs={[["Main", t.menu[0].n], ["Side", t.menu[2].n], ["Drink", <span key="d" className="bad-t">Not selected</span>]]} />
            <div className="mt-4"><Btn kind="primary lg btn-block disabled">Add combo · {$(24.95)}</Btn></div>
            <div className="text-xs2 mut text-center mt-2">Pick a drink to continue</div>
          </div>
        </div>
      </div>
    </Page>
  );
}

export function Cart({ t }) {
  const L = lines(t);
  return (
    <Page t={t} title="Your cart" sub={`${L.length} items from ${t.name}`} k="d1">
      <div className="sf-2col">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><h3>{L.length} items</h3><a className="text-sm2 bad-t cursor-pointer"><Icon name="trash" size={14} /> Clear cart</a></div>
            <div className="card-b">
              {L.map(([m, q]) => (
                <div className="lrow" key={m.n}>
                  <P t={t} k={m.img} style={{ width: 84, height: 84 }} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5"><VegDot veg={m.veg} /><b>{m.n}</b></div>
                    <div className="text-sm2 mut">Regular · {m.spice ? "Medium spice" : "Standard"}</div>
                    <Go to="modifier-selection" className="text-sm2 pri-c">Edit</Go>
                  </div>
                  <div className="flex flex-col gap-2 items-end"><b className="tnum">{$(m.p * q)}</b><Qty n={q} /></div>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <div className="card-h"><h3>Complete your meal</h3></div>
            <div className="card-b">
              <div className="grid grid-cols-3 gap-4 tab:grid-cols-2 mob:grid-cols-1">
                {t.menu.slice(5, 8).map((m) => (
                  <div className="flex items-center gap-2.5" key={m.n}>
                    <P t={t} k={m.img} style={{ width: 56, height: 56, borderRadius: 12 }} />
                    <div className="flex-1 min-w-0"><div className="text-sm2 font-b trunc">{m.n}</div><div className="text-xs2 mut">{$(m.p)}</div></div>
                    <ToastOn className="addb" style={{ width: 32, height: 32 }} toast={`Added ${m.n}`} aria-label={`Add ${m.n}`}><Icon name="plus" size={16} /></ToastOn>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="card"><div className="card-b flex items-center gap-2"><div className="flex-1"><InpIcon icon="tag" placeholder="Promo code" value={t.promo.code} /></div><Btn kind="soft" icon="check">Applied</Btn></div></div>
        </div>
        <Summary t={t} sw cta={<>
          <Go as="button" to="checkout" className="btn primary lg btn-block"><Icon name="arrowR" size={17} /><span>Proceed to checkout</span></Go>
          <div className="mt-2"><Go as="button" to="guest-checkout" className="btn ghost btn-block"><span>Checkout as guest</span></Go></div>
        </>} />
      </div>
    </Page>
  );
}

/* Catering & events and Quote requested. */
import { Av, Field, Icon, Inp, Sel, Stars } from "@/components/ui";
import Go from "../Go";
import { $, Crumbs, InfoHero, P } from "../kit";
import { RvProg, RvSec, SumRows } from "./booking";
import { Faq } from "./info";
import ScrollTo from "../ScrollTo";

export function Catering({ t }) {
  const m = t.menu;
  const svc = [["brief", "Office lunches", "Boxed meals & buffets delivered for meetings and team lunches.", "from $16 / guest", true], ["box", "Party trays", "Half and full trays for pickup or delivery — perfect for home parties.", "from $55 / tray"], ["chef", "Full-service buffet", "We set up, serve and clear away. Staff, chafing dishes and linens included.", "from $32 / guest"], ["heart", "Weddings & events", "Custom menus, live stations and a dedicated event manager.", "custom quote"]];
  const tiers = [["Classic", 18, "Great for office lunches", [m[0].n, m[2].n, m[3].n, "Seasonal salad", "Bottled water"], false], ["Signature", 26, "Our most popular package", [m[0].n, m[1].n, m[4].n, m[2].n, m[6].n, "Soft drinks"], true], ["Grand feast", 38, "For celebrations & weddings", [m[0].n, m[1].n, m[4].n, m[7].n, m[3].n, m[6].n, "Live station & 2 servers"], false]];
  const steps = [["doc", "Tell us about your event", "Date, guests, location and any dietary needs."], ["msg", "Get a quote in 2 hours", "Our catering manager sends a tailored menu and price."], ["card", "Confirm with 25% deposit", "Lock in your date — the balance is due on the day."], ["truck", "We deliver & set up", "Hot, on time and beautifully presented."]];
  return (
    <>
      <InfoHero t={t} kicker="Catering & events" title={`Catering by ${t.name}`} sub="Office lunches, party trays and full-service events for 10 to 300 guests — cooked fresh and delivered across New York." k="d1" />
      <div className="sf-in rv">
        <Crumbs label="Catering" right={<div className="ml-auto flex items-center gap-2 text-sm2"><span className="flex items-center gap-1.5"><Stars n={5} size={13} /><b>4.9</b></span><span className="mut">· 600+ events catered</span></div>} />
        <div className="cg-facts">
          {[["users", "10–300", "guests per event"], ["clock", "24–72 h", "notice needed"], ["tag", "$250", "minimum order"], ["truck", "15 km", "free delivery over $500"]].map(([i, a, b]) => <div key={b}><Icon name={i} size={22} /><div><b>{a}</b><small>{b}</small></div></div>)}
        </div>

        <div className="ll-sh"><h2>How can we <em>help?</em></h2><ScrollTo target="quote">Get a quote <Icon name="arrowR" size={15} /></ScrollTo></div>
        <div className="cg-svc">
          {svc.map(([i, a, b, p, on], k) => (
            <div className={`cg-s ${on ? "on" : ""}`} key={a}>
              <div className="pimg-w"><P t={t} k={["d4", "d3", "hero", "d2"][k]} /><span className="ic3"><Icon name={i} size={20} /></span></div>
              <div className="bd"><b>{a}</b><p>{b}</p><span className="pr">{p}</span></div>
            </div>
          ))}
        </div>

        <div className="ll-sh"><h2>Catering <em>packages</em></h2><span className="text-sm2 mut">Priced per guest · minimum 10 guests</span></div>
        <div className="cg-tiers">
          {tiers.map(([n, p, d, items, pop]) => (
            <div className={`cg-t ${pop ? "pop" : ""}`} key={n}>
              {pop && <span className="cg-pop">Most popular</span>}
              <div className="lbl-up">{d}</div>
              <h3>{n}</h3>
              <div className="cg-price"><b>${p}</b><span>per guest</span></div>
              <ul>{items.map((x) => <li key={x}><Icon name="check" size={15} />{x}</li>)}</ul>
              <div className="text-xs2 mut">Serves 10+ · plates, cutlery &amp; napkins included</div>
              <ScrollTo target="quote" className={`ll-btn ${pop ? "p" : "o"} sm`}>Choose {n}</ScrollTo>
            </div>
          ))}
        </div>

        <div className="ll-sh"><h2>Party <em>trays</em></h2><Go to="category-listing">See full menu <Icon name="arrowR" size={15} /></Go></div>
        <div className="cg-trays">
          {m.slice(0, 6).map((x) => (
            <div className="cg-tray" key={x.n}>
              <P t={t} k={x.img} />
              <div className="bd">
                <div className="flex items-center gap-1.5"><span className={`vd ${x.veg ? "veg" : "nv"}`} /><b>{x.n}</b></div>
                <div className="cg-sz">
                  <span><small>Half tray · serves 8–10</small><b>{$(Math.round(x.p * 5))}</b></span>
                  <span><small>Full tray · serves 18–20</small><b>{$(Math.round(x.p * 9))}</b></span>
                </div>
                <button type="button" className="rv-chip sm"><Icon name="plus" size={14} />Add to quote</button>
              </div>
            </div>
          ))}
        </div>

        <div className="ll-sh"><h2>How it <em>works</em></h2></div>
        <div className="cg-steps">
          {steps.map(([i, a, b], k) => <div key={a}><span className="n">{k + 1}</span><span className="ic3"><Icon name={i} size={22} /></span><b>{a}</b><p>{b}</p></div>)}
        </div>

        <div className="ll-sh"><h2>Request a <em>quote</em></h2><span className="text-sm2 mut">Orders under $300 need 24 h notice · 50+ guests need 72 h</span></div>
        <div className="rv-wrap" style={{ paddingTop: 0 }}>
          <div className="rv-card" id="quote">
            <RvProg steps={[["Event", "on"], ["Menu", ""], ["Contact", ""], ["Quote", ""]]} />
            <RvSec n={1} title="Your event">
              <div className="form">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <Field label="Event type"><Sel options={["Office lunch / meeting", "Birthday party", "Wedding", "Corporate event", "Religious / cultural celebration", "Other"]} /></Field>
                  <Field label="Date"><Inp value="Saturday, 12 December 2026" /></Field>
                </div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <Field label="Serving time"><Sel options={["12:00 PM", "12:30 PM", "1:00 PM", "6:00 PM", "7:00 PM"]} value="12:30 PM" /></Field>
                  <Field label="Budget per guest"><Sel options={["$15 – $25", "$25 – $35", "$35 – $50", "$50+"]} /></Field>
                </div>
              </div>
              <div className="lbl-up mut mt-4 mb-2">Number of guests</div>
              <div className="rv-party">{["10–25", "26–50", "51–100", "101–200", "200+"].map((g, i) => <button type="button" key={g} className={`rv-opt wide ${i === 1 ? "on" : ""}`}>{g}</button>)}</div>
            </RvSec>
            <RvSec n={2} title="Service style">
              <div className="cg-styles">
                {[["bag", "Pickup", "Collect from our kitchen", "Free"], ["truck", "Delivery & drop-off", "Within 15 km, set up in 10 min", "$45"], ["chef", "Full service", "Setup, staff & clear-away", "from $180"]].map(([i, a, b, p], k) => (
                  <label className={`cg-style ${k === 1 ? "on" : ""}`} key={a}><Icon name={i} size={22} /><b>{a}</b><small>{b}</small><span>{p}</span></label>
                ))}
              </div>
              <div className="mt-4"><Field label="Event address"><Inp placeholder="Street, city, ZIP" value="200 Park Ave, Floor 14, New York, NY 10166" /></Field></div>
            </RvSec>
            <RvSec n={3} title="Menu & dietary needs">
              <div className="mb-3"><Field label="Package"><Sel options={tiers.map(([n, p]) => `${n} — $${p} per guest`)} value="Signature — $26 per guest" /></Field></div>
              <div className="rv-chips">{["Vegetarian", "Vegan", "Gluten-free", "Nut-free", "Halal", "Kosher-style", "Dairy-free"].map((l, i) => <button type="button" key={l} className={`rv-chip sm ${i === 0 || i === 2 ? "on" : ""}`}>{l}</button>)}</div>
              <div className="mt-4"><Field label="Anything else we should know?"><textarea className="ta" rows={3} placeholder="Allergies, timings, access, equipment…" defaultValue="About 12 vegetarians. Loading dock on 45th St, lift to floor 14." /></Field></div>
            </RvSec>
            <RvSec n={4} title="Your contact details">
              <div className="form">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="Full name"><Inp placeholder="Your name" value="Daniel Kim" /></Field><Field label="Company (optional)"><Inp placeholder="Company" value="Northwind Partners" /></Field></div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="Mobile"><Inp placeholder="+1 (212) 555-0000" value="+1 (646) 555-0119" type="tel" /></Field><Field label="Email"><Inp placeholder="you@example.com" value="daniel.kim@northwind.co" type="email" /></Field></div>
              </div>
            </RvSec>
            <div className="rv-foot"><span className="text-sm2 mut"><Icon name="clock" size={15} /> We reply within 2 hours, 9 AM – 9 PM.</span><Go to="quote-requested" className="ll-btn p">Request my quote <Icon name="arrowR" size={16} /></Go></div>
          </div>

          <aside className="rv-sum">
            <div className="ph"><P t={t} k="d1" /><div className="cap"><small>Estimate for</small><b>40 guests · Signature</b></div></div>
            <SumRows rows={[["users", "Guests", "40 people"], ["cal", "Date", "Sat, 12 Dec · 12:30 PM"], ["truck", "Service", "Delivery & drop-off"], ["pin", "Where", "Midtown, New York"]]} />
            <div className="cg-calc">
              {[["Signature × 40 guests", "$1,040.00"], ["Delivery & setup", "$45.00"], ["Disposable serveware", "Included"], ["Tax (8.875%)", "$96.29"]].map(([a, b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}
              <div className="tot"><span>Estimated total</span><b>$1,181.29</b></div>
              <div className="dep"><span>25% deposit to confirm</span><b>$295.32</b></div>
            </div>
            <ul className="rv-pol">
              <li><Icon name="checkc" size={15} />Minimum order $250 · 10 guests</li>
              <li><Icon name="checkc" size={15} />Free tasting for weddings and events over 100 guests</li>
              <li><Icon name="info" size={15} />Free cancellation up to 72 hours before your event</li>
            </ul>
            <Go to="quote-requested" className="ll-btn p rv-cta"><Icon name="send" size={17} />Request my quote</Go>
            <p className="rv-fine">Final price confirmed in your quote. Prefer to talk? Call <b>{t.phone}</b></p>
          </aside>
        </div>

        <div className="ll-rev-h"><h2>Trusted for events across New York</h2></div>
        <div className="ll-revs">
          <div className="g">
            {[["Sarah L.", "Office manager", `Lunch for 60 arrived early, hot and beautifully labelled for allergies. The ${m[0].n} was gone in minutes.`], ["James & Ana", "Wedding, 180 guests", "From the tasting to the last plate, the team was calm and generous. Guests still talk about the food."], ["Rachel P.", "Birthday party", "Ordered two full trays for pickup — easy to book, great value and plenty left over."]].map(([n, c, q]) => (
              <div className="ll-rv" key={n}><Stars n={5} size={15} /><p style={{ lineHeight: 1.7, color: "var(--t-ink2)" }}>“{q}”</p><div className="flex items-center gap-2.5"><Av name={n} /><div><b className="text-sm2">{n}</b><div className="text-xs2 mut">{c}</div></div></div></div>
            ))}
          </div>
        </div>

        <div className="ll-rev-h"><h2>Catering FAQ</h2></div>
        <Faq items={[["How much notice do you need?", "Orders under $300 need 24 hours, orders for 50+ guests need 72 hours, and weddings are best booked 4–8 weeks ahead."], ["Is there a minimum order?", "Yes — $250 or 10 guests, whichever is greater. Delivery is free within 15 km on orders over $500."], ["Can you handle allergies and dietary needs?", "Yes. Every tray is labelled, and we prepare vegetarian, vegan, gluten-free and nut-free dishes separately."], ["What does full service include?", "Setup, chafing dishes, serving staff, linens and clear-away. Rentals such as tables and chairs can be added."]]} />
      </div>
    </>
  );
}

export function QuoteRequested({ t }) {
  return (
    <>
      <InfoHero t={t} kicker="Thank you, Daniel" title="Quote request received" sub="Our catering manager will reply to daniel.kim@northwind.co within 2 hours with your tailored menu and price." k="d1" />
      <div className="sf-in rv">
        <div className="rv-ticket">
          <div className="top"><span className="chk"><Icon name="check" size={30} /></span><div className="t1">Request sent</div><p>{t.name} Catering</p><span className="code">REQUEST CT-20931</span></div>
          <div className="rv-tg">{[["cal", "Event", "Sat, 12 Dec"], ["users", "Guests", "26–50"], ["utensils", "Package", "Signature"], ["truck", "Service", "Delivery"]].map(([i, a, b]) => <div key={a}><Icon name={i} size={20} /><small>{a}</small><b>{b}</b></div>)}</div>
          <div className="perf" />
          <div className="cg-track">
            {[["Request received", "Just now", "done"], ["Chef reviews your menu", "Within 1 hour", "on"], ["Quote sent to you", "Within 2 hours", ""], ["Confirm with 25% deposit", "Locks in your date", ""]].map(([a, b, s]) => (
              <div className={s} key={a}><i>{s === "done" ? <Icon name="check" size={13} /> : null}</i><div><b>{a}</b><small>{b}</small></div></div>
            ))}
          </div>
          <div className="rv-acts">
            <a className="ll-btn p sm"><Icon name="call" size={15} />Call catering</a>
            <Go to="catering" className="ll-btn o sm"><Icon name="edit" size={15} />Edit request</Go>
            <Go to="category-listing" className="ll-btn o sm"><Icon name="book" size={15} />Browse the menu</Go>
          </div>
        </div>
      </div>
    </>
  );
}

"use client";
/* Catering & events and Quote requested. */
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Av, Field, Icon, Stars } from "@/components/ui";
import { useToast } from "@/components/ui/interactive";
import { cateringAPI } from "@/lib/api";
import { todayIsoLocal, validateEmail, validateMoney, validateNonPastDate, validatePersonName, validatePhone, validateRequiredText } from "@/lib/validation";
import Go from "../Go";
import { $, Crumbs, InfoHero, P } from "../kit";
import ScrollTo from "../ScrollTo";
import { useOptionalStorefrontCart } from "../StorefrontCartContext";
import { RvProg, RvSec, SumRows } from "./booking";
import { Faq } from "./info";

const GUEST_TIERS = [
  { label: "10–25", count: 18 },
  { label: "26–50", count: 40 },
  { label: "51–100", count: 75 },
  { label: "101–200", count: 150 },
  { label: "200+", count: 220 },
];

const SERVICE_STYLES = [
  { id: "Pickup", icon: "bag", desc: "Collect from our kitchen", feeLabel: "Free", fee: 0 },
  { id: "Delivery & drop-off", icon: "truck", desc: "Within 15 km, set up in 10 min", feeLabel: "$45", fee: 45 },
  { id: "Full service", icon: "chef", desc: "Setup, staff & clear-away", feeLabel: "from $180", fee: 180 },
];

const DIETARY_OPTS = ["Vegetarian", "Vegan", "Gluten-free", "Nut-free", "Halal", "Kosher-style", "Dairy-free"];

export function Catering({ t }) {
  const params = useParams();
  const router = useRouter();
  const toast = useToast();
  const cart = useOptionalStorefrontCart();
  const m = t.menu || [];

  const svc = [
    ["brief", "Office lunches", "Boxed meals & buffets delivered for meetings and team lunches.", "from $16 / guest", "Office lunch / meeting", 1],
    ["box", "Party trays", "Half and full trays for pickup or delivery — perfect for home parties.", "from $55 / tray", "Birthday party", 0],
    ["chef", "Full-service buffet", "We set up, serve and clear away. Staff, chafing dishes and linens included.", "from $32 / guest", "Corporate event", 2],
    ["heart", "Weddings & events", "Custom menus, live stations and a dedicated event manager.", "custom quote", "Wedding", 2],
  ];

  const tiers = [
    ["Classic", 18, "Great for office lunches", [m[0]?.n, m[2]?.n, m[3]?.n, "Seasonal salad", "Bottled water"].filter(Boolean), false],
    ["Signature", 26, "Our most popular package", [m[0]?.n, m[1]?.n, m[4]?.n, m[2]?.n, m[6]?.n, "Soft drinks"].filter(Boolean), true],
    ["Grand feast", 38, "For celebrations & weddings", [m[0]?.n, m[1]?.n, m[4]?.n, m[7]?.n, m[3]?.n, m[6]?.n, "Live station & 2 servers"].filter(Boolean), false],
  ];

  const steps = [
    ["doc", "Tell us about your event", "Date, guests, location and any dietary needs."],
    ["msg", "Get a quote in 2 hours", "Our catering manager sends a tailored menu and price."],
    ["card", "Confirm with 25% deposit", "Lock in your date — the balance is due on the day."],
    ["truck", "We deliver & set up", "Hot, on time and beautifully presented."],
  ];

  const [activeSvcIdx, setActiveSvcIdx] = useState(0);
  const [minDate, setMinDate] = useState("");
  const [eventType, setEventType] = useState("Corporate event");
  const [eventDate, setEventDate] = useState("");
  const [servingTime, setServingTime] = useState("12:30 PM");
  const [budgetPerGuest, setBudgetPerGuest] = useState("$25 – $35");
  const [guestTierIdx, setGuestTierIdx] = useState(1);
  const [guestCount, setGuestCount] = useState(GUEST_TIERS[1].count);
  const [serviceStyleIdx, setServiceStyleIdx] = useState(1);
  const [eventAddress, setEventAddress] = useState("");
  const [selectedPkgName, setSelectedPkgName] = useState("Signature");
  const [dietary, setDietary] = useState([]);
  const [notes, setNotes] = useState("");
  const [selectedTrays, setSelectedTrays] = useState([]);
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const today = todayIsoLocal();
    setMinDate(today);
    const future = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    const y = future.getFullYear();
    const mon = String(future.getMonth() + 1).padStart(2, "0");
    const day = String(future.getDate()).padStart(2, "0");
    setEventDate((prev) => prev || `${y}-${mon}-${day}`);
  }, []);

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!fullName && u.name) setFullName(u.name);
    if (!phone && u.phone) setPhone(u.phone);
    if (!email && u.email) setEmail(u.email);
  }, [cart?.customer]);

  const activePkg = tiers.find(([n]) => n === selectedPkgName) || tiers[1];
  const pkgPrice = activePkg[1];
  const activeService = SERVICE_STYLES[serviceStyleIdx] || SERVICE_STYLES[1];
  const traysTotal = selectedTrays.reduce((sum, x) => sum + Number(x.price || 0), 0);
  const cateringBase = pkgPrice * guestCount;
  const serviceFee = activeService.fee;
  const taxable = cateringBase + traysTotal + serviceFee;
  const tax = +(taxable * 0.08875).toFixed(2);
  const estTotal = +(taxable + tax).toFixed(2);
  const deposit = +(estTotal * 0.25).toFixed(2);

  const toggleTray = (dish) => {
    const halfPrice = Math.round(dish.p * 5);
    const exists = selectedTrays.some((x) => x.name === dish.n);
    if (exists) {
      setSelectedTrays((prev) => prev.filter((x) => x.name !== dish.n));
      toast?.(`Removed ${dish.n} tray from quote`);
    } else {
      setSelectedTrays((prev) => [...prev, { name: dish.n, price: halfPrice }]);
      toast?.(`Added ${dish.n} half tray (${$(halfPrice)}) to quote`);
    }
  };

  const toggleDietary = (label) => {
    setDietary((prev) => (prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]));
  };

  const hasEventReady = Boolean(eventDate && guestCount >= 10 && (activeService.id === "Pickup" || eventAddress.trim()));
  const hasContactReady = Boolean(fullName.trim() && phone.trim() && email.trim());
  const progSteps = [
    ["Event", hasEventReady ? "done" : "on", "cg-sec-1"],
    ["Menu", selectedTrays.length > 0 || dietary.length > 0 ? "done" : hasEventReady ? "on" : "", "cg-sec-3"],
    ["Contact", hasContactReady ? "done" : hasEventReady ? "on" : "", "cg-sec-4"],
    ["Quote", hasEventReady && hasContactReady ? "on" : "", "cg-foot"],
  ];

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError("");
    const err =
      validateNonPastDate(eventDate, "Event date") ||
      validateMoney(guestCount, "Estimated guests", { min: 10, max: 5000 }) ||
      (activeService.id !== "Pickup" ? validateRequiredText(eventAddress, "Event address", 5, 220) : null) ||
      validatePersonName(fullName, "Full name") ||
      validatePhone(phone, { required: true, label: "Mobile number" }) ||
      validateEmail(email, { required: true, label: "Email" });

    if (err) {
      setError(err);
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        restaurantId: cart?.restaurantId,
        eventType,
        eventDate,
        servingTime,
        guestCount: Number(guestCount),
        guestTier: GUEST_TIERS[guestTierIdx]?.label || `${guestCount}`,
        packagePreference: `${activePkg[0]} ($${pkgPrice}/guest)`,
        packageName: activePkg[0],
        serviceStyle: activeService.id,
        eventAddress: eventAddress.trim() || t.addr,
        budgetRange: budgetPerGuest,
        dietary,
        trays: selectedTrays,
        estimatedTotal: estTotal,
        additionalNotes: notes.trim(),
        customerName: fullName.trim(),
        company: company.trim(),
        customerEmail: email.trim(),
        customerPhone: phone.trim(),
        quoteCode: `CT-${String(Date.now()).slice(-5)}`,
      };

      let saved = payload;
      if (t._live?.isLive && cart?.restaurantId) {
        const res = await cateringAPI.createInquiry(payload, cart.tenantId);
        saved = { ...payload, ...(res.data || res.inquiry || res) };
      }
      cart?.saveLastCatering?.(saved);
      toast?.("Catering quote request sent!");
      const dest = params?.tenant
        ? `/site/${params.tenant}/quote-requested`
        : `/storefront/${params?.theme || t.id || "masala"}/quote-requested`;
      router.push(dest);
    } catch (errCat) {
      setError(errCat?.message || "Unable to submit catering quote request.");
    } finally {
      setSubmitting(false);
    }
  };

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
          {svc.map(([i, a, b, p, evType, svcStyle], k) => {
            const on = activeSvcIdx === k;
            return (
              <div
                className={`cg-s ${on ? "on" : ""}`}
                key={a}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                onClick={() => {
                  setActiveSvcIdx(k);
                  setEventType(evType);
                  setServiceStyleIdx(svcStyle);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSvcIdx(k);
                    setEventType(evType);
                    setServiceStyleIdx(svcStyle);
                  }
                }}
              >
                <div className="pimg-w"><P t={t} k={["d4", "d3", "hero", "d2"][k]} /><span className="ic3"><Icon name={i} size={20} /></span></div>
                <div className="bd"><b>{a}</b><p>{b}</p><span className="pr">{p}</span></div>
              </div>
            );
          })}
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
              <button
                type="button"
                className={`ll-btn ${pop ? "p" : "o"} sm`}
                onClick={() => {
                  setSelectedPkgName(n);
                  document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
                  toast?.(`Selected ${n} package ($${p}/guest)`);
                }}
              >
                {selectedPkgName === n ? `Selected: ${n}` : `Choose ${n}`}
              </button>
            </div>
          ))}
        </div>

        <div className="ll-sh"><h2>Party <em>trays</em></h2><Go to="category-listing">See full menu <Icon name="arrowR" size={15} /></Go></div>
        <div className="cg-trays">
          {m.slice(0, 6).map((x) => {
            const added = selectedTrays.some((tr) => tr.name === x.n);
            return (
              <div className="cg-tray" key={x.n}>
                <P t={t} k={x.img} />
                <div className="bd">
                  <div className="flex items-center gap-1.5"><span className={`vd ${x.veg ? "veg" : "nv"}`} /><b>{x.n}</b></div>
                  <div className="cg-sz">
                    <span><small>Half tray · serves 8–10</small><b>{$(Math.round(x.p * 5))}</b></span>
                    <span><small>Full tray · serves 18–20</small><b>{$(Math.round(x.p * 9))}</b></span>
                  </div>
                  <button
                    type="button"
                    className={`rv-chip sm ${added ? "on" : ""}`}
                    aria-pressed={added}
                    onClick={() => toggleTray(x)}
                  >
                    <Icon name={added ? "check" : "plus"} size={14} />
                    {added ? "Added to quote" : "Add to quote"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="ll-sh"><h2>How it <em>works</em></h2></div>
        <div className="cg-steps">
          {steps.map(([i, a, b], k) => <div key={a}><span className="n">{k + 1}</span><span className="ic3"><Icon name={i} size={22} /></span><b>{a}</b><p>{b}</p></div>)}
        </div>

        <div className="ll-sh"><h2>Request a <em>quote</em></h2><span className="text-sm2 mut">Orders under $300 need 24 h notice · 50+ guests need 72 h</span></div>
        <form onSubmit={handleSubmit} noValidate className="rv-wrap" style={{ paddingTop: 0 }}>
          <div className="rv-card" id="quote">
            <RvProg
              steps={progSteps}
              onStepClick={(targetId) => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            />
            {error && (
              <div className="p-4 pb-0">
                <div className="err-sum"><Icon name="alert" size={16} /><span>{error}</span></div>
              </div>
            )}

            <RvSec id="cg-sec-1" n={1} title="Your event">
              <div className="form">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <Field label="Event type">
                    <select id="cg-evtype" className="sel" value={eventType} onChange={(e) => setEventType(e.target.value)}>
                      {["Office lunch / meeting", "Birthday party", "Wedding", "Corporate event", "Religious / cultural celebration", "Other"].map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Date *">
                    <input id="cg-date" className="inp" type="date" min={minDate || undefined} required value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
                  </Field>
                </div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <Field label="Serving time">
                    <select id="cg-time" className="sel" value={servingTime} onChange={(e) => setServingTime(e.target.value)}>
                      {["12:00 PM", "12:30 PM", "1:00 PM", "6:00 PM", "7:00 PM"].map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Budget per guest">
                    <select id="cg-budget" className="sel" value={budgetPerGuest} onChange={(e) => setBudgetPerGuest(e.target.value)}>
                      {["$15 – $25", "$25 – $35", "$35 – $50", "$50+"].map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>
              <div className="lbl-up mut mt-4 mb-2">Number of guests ({guestCount} estimated)</div>
              <div className="rv-party" role="group" aria-label="Number of guests">
                {GUEST_TIERS.map((gt, idx) => {
                  const on = guestTierIdx === idx;
                  return (
                    <button
                      type="button"
                      key={gt.label}
                      className={`rv-opt wide ${on ? "on" : ""}`}
                      aria-pressed={on}
                      onClick={() => { setGuestTierIdx(idx); setGuestCount(gt.count); }}
                    >
                      {gt.label}
                    </button>
                  );
                })}
              </div>
            </RvSec>

            <RvSec id="cg-sec-2" n={2} title="Service style">
              <div className="cg-styles" role="radiogroup" aria-label="Service style">
                {SERVICE_STYLES.map((st, k) => {
                  const on = serviceStyleIdx === k;
                  return (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={on}
                      className={`cg-style text-left ${on ? "on" : ""}`}
                      key={st.id}
                      onClick={() => setServiceStyleIdx(k)}
                    >
                      <Icon name={st.icon} size={22} /><b>{st.id}</b><small>{st.desc}</small><span>{st.feeLabel}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-4">
                <Field label={activeService.id === "Pickup" ? "Pickup notes (optional)" : "Event address *"}>
                  <input
                    id="cg-address"
                    className="inp"
                    placeholder={activeService.id === "Pickup" ? "Kitchen pickup time or vehicle notes" : "Street, floor/suite, city, ZIP"}
                    value={eventAddress}
                    onChange={(e) => setEventAddress(e.target.value)}
                  />
                </Field>
              </div>
            </RvSec>

            <RvSec id="cg-sec-3" n={3} title="Menu & dietary needs">
              <div className="mb-3">
                <Field label="Package">
                  <select id="cg-pkg" className="sel" value={selectedPkgName} onChange={(e) => setSelectedPkgName(e.target.value)}>
                    {tiers.map(([name, price]) => (
                      <option key={name} value={name}>{name} — ${price} per guest</option>
                    ))}
                  </select>
                </Field>
              </div>
              <div className="rv-chips" role="group" aria-label="Dietary preferences">
                {DIETARY_OPTS.map((l) => {
                  const on = dietary.includes(l);
                  return (
                    <button
                      type="button"
                      key={l}
                      className={`rv-chip sm ${on ? "on" : ""}`}
                      aria-pressed={on}
                      onClick={() => toggleDietary(l)}
                    >
                      {l}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4">
                <Field label="Anything else we should know?">
                  <textarea
                    id="cg-notes"
                    className="ta"
                    rows={3}
                    placeholder="Allergies, timings, loading dock access, setup equipment…"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </Field>
              </div>
            </RvSec>

            <RvSec id="cg-sec-4" n={4} title="Your contact details">
              <div className="form">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <div className="field">
                    <label htmlFor="cg-name">Full name *</label>
                    <input id="cg-name" name="name" autoComplete="name" required className="inp" placeholder="Your full name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="cg-company">Company (optional)</label>
                    <input id="cg-company" name="organization" autoComplete="organization" className="inp" placeholder="Company or event host" value={company} onChange={(e) => setCompany(e.target.value)} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <div className="field">
                    <label htmlFor="cg-phone">Mobile *</label>
                    <input id="cg-phone" name="tel" type="tel" inputMode="tel" autoComplete="tel" required className="inp" placeholder="+1 (212) 555-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="cg-email">Email *</label>
                    <input id="cg-email" name="email" type="email" autoComplete="email" spellCheck={false} required className="inp" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>
              </div>
            </RvSec>

            <div className="rv-foot" id="cg-foot">
              <span className="text-sm2 mut"><Icon name="clock" size={15} /> We reply within 2 hours, 9 AM – 9 PM.</span>
              <button type="submit" disabled={submitting} className="ll-btn p">
                {submitting ? "Submitting…" : "Request my quote"} <Icon name="arrowR" size={16} />
              </button>
            </div>
          </div>

          <aside className="rv-sum">
            <div className="ph"><P t={t} k="d1" /><div className="cap"><small>Estimate for</small><b>{guestCount} guests · {activePkg[0]}</b></div></div>
            <SumRows rows={[
              ["users", "Guests", `${guestCount} people (${GUEST_TIERS[guestTierIdx]?.label || guestCount})`],
              ["cal", "Date", `${eventDate || "Select date"} · ${servingTime}`],
              ["truck", "Service", activeService.id],
              ["pin", "Where", eventAddress.trim() || (activeService.id === "Pickup" ? "Kitchen pickup" : "Enter address")],
            ]} />
            <div className="cg-calc">
              <div><span>{activePkg[0]} × {guestCount} guests</span><b>{$(cateringBase)}</b></div>
              {selectedTrays.length > 0 && (
                <div><span>Party trays ({selectedTrays.length})</span><b>{$(traysTotal)}</b></div>
              )}
              <div><span>{activeService.id === "Pickup" ? "Kitchen pickup" : activeService.id === "Full service" ? "Full-service staffing" : "Delivery & setup"}</span><b>{serviceFee > 0 ? $(serviceFee) : "Free"}</b></div>
              <div><span>Disposable serveware</span><b>Included</b></div>
              <div><span>Tax (8.875%)</span><b>{$(tax)}</b></div>
              <div className="tot"><span>Estimated total</span><b>{$(estTotal)}</b></div>
              <div className="dep"><span>25% deposit to confirm</span><b>{$(deposit)}</b></div>
            </div>
            <ul className="rv-pol">
              <li><Icon name="checkc" size={15} />Minimum order $250 · 10 guests</li>
              <li><Icon name="checkc" size={15} />Free tasting for weddings and events over 100 guests</li>
              <li><Icon name="info" size={15} />Free cancellation up to 72 hours before your event</li>
            </ul>
            <button type="submit" disabled={submitting} className="ll-btn p rv-cta">
              <Icon name="send" size={17} />{submitting ? "Sending…" : "Request my quote"}
            </button>
            <p className="rv-fine">Final price confirmed in your quote. Prefer to talk? Call <b>{t.phone}</b></p>
          </aside>
        </form>

        <div className="ll-rev-h"><h2>Trusted for events across New York</h2></div>
        <div className="ll-revs">
          <div className="g">
            {[["Sarah L.", "Office manager", `Lunch for 60 arrived early, hot and beautifully labelled for allergies. The ${m[0]?.n || "signature platter"} was gone in minutes.`], ["James & Ana", "Wedding, 180 guests", "From the tasting to the last plate, the team was calm and generous. Guests still talk about the food."], ["Rachel P.", "Birthday party", "Ordered two full trays for pickup — easy to book, great value and plenty left over."]].map(([n, c, q]) => (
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
  const cart = useOptionalStorefrontCart();
  const inq = cart?.lastCatering;
  const firstName = inq?.customerName ? String(inq.customerName).split(" ")[0] : "friend";
  const subText = inq?.customerEmail
    ? `Our catering manager will reply to ${inq.customerEmail} within 2 hours with your tailored menu and price.`
    : "Our catering manager will reply shortly with your tailored menu and quote.";
  const code = inq?.quoteCode || inq?._id?.slice(-6)?.toUpperCase() || "CT-QUOTE";

  return (
    <>
      <InfoHero t={t} kicker={`Thank you, ${firstName}`} title="Quote request received" sub={subText} k="d1" />
      <div className="sf-in rv">
        <div className="rv-ticket">
          <div className="top"><span className="chk"><Icon name="check" size={30} /></span><div className="t1">Request sent</div><p>{t.name} Catering</p><span className="code">REQUEST {code}</span></div>
          <div className="rv-tg">
            {[
              ["cal", "Event", inq?.eventDate || "Requested"],
              ["users", "Guests", inq?.guestTier || (inq?.guestCount ? `${inq.guestCount}` : "Group")],
              ["utensils", "Package", inq?.packageName || "Signature"],
              ["truck", "Service", inq?.serviceStyle || "Delivery"],
            ].map(([i, a, b]) => <div key={a}><Icon name={i} size={20} /><small>{a}</small><b>{b}</b></div>)}
          </div>
          <div className="perf" />
          <div className="cg-track">
            {[["Request received", "Just now", "done"], ["Chef reviews your menu", "Within 1 hour", "on"], ["Quote sent to you", "Within 2 hours", ""], ["Confirm with 25% deposit", "Locks in your date", ""]].map(([a, b, s]) => (
              <div className={s} key={a}><i>{s === "done" ? <Icon name="check" size={13} /> : null}</i><div><b>{a}</b><small>{b}</small></div></div>
            ))}
          </div>
          <div className="rv-acts">
            {t.phone && <a href={`tel:${t.phone}`} className="ll-btn p sm"><Icon name="call" size={15} />Call catering</a>}
            <Go to="catering" className="ll-btn o sm"><Icon name="edit" size={15} />Edit request</Go>
            <Go to="category-listing" className="ll-btn o sm"><Icon name="book" size={15} />Browse the menu</Go>
          </div>
        </div>
      </div>
    </>
  );
}

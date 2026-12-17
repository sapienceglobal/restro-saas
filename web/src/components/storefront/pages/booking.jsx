"use client";
/* Book a table and Reservation confirmed. */
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Field, Icon, Stars } from "@/components/ui";
import { useToast } from "@/components/ui/interactive";
import { reservationAPI } from "@/lib/api";
import { todayIsoLocal, validateEmail, validateNonPastDate, validatePersonName, validatePhone } from "@/lib/validation";
import Go from "../Go";
import { Crumbs, InfoHero, P, Scr } from "../kit";
import { useOptionalStorefrontCart } from "../StorefrontCartContext";
import { Faq } from "./info";

const FALLBACK_DAYS = [
  { key: "d1", iso: "", wd: "Tmrw", day: "1", mon: "Upcoming", fullLabel: "Tomorrow", status: "ok" },
  { key: "d2", iso: "", wd: "Day 2", day: "2", mon: "Upcoming", fullLabel: "In 2 days", status: "ok" },
  { key: "d3", iso: "", wd: "Day 3", day: "3", mon: "Upcoming", fullLabel: "In 3 days", status: "ok" },
  { key: "d4", iso: "", wd: "Day 4", day: "4", mon: "Upcoming", fullLabel: "In 4 days", status: "low" },
  { key: "d5", iso: "", wd: "Day 5", day: "5", mon: "Upcoming", fullLabel: "In 5 days", status: "ok" },
  { key: "d6", iso: "", wd: "Day 6", day: "6", mon: "Upcoming", fullLabel: "In 6 days", status: "ok" },
  { key: "d7", iso: "", wd: "Day 7", day: "7", mon: "Upcoming", fullLabel: "In 7 days", status: "ok" },
];

function buildUpcomingDays(count = 14) {
  const out = [];
  const now = new Date();
  for (let i = 0; i < count; i += 1) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const dayNum = String(d.getDate()).padStart(2, "0");
    const iso = `${y}-${m}-${dayNum}`;
    const wdShort = d.toLocaleDateString("en-US", { weekday: "short" });
    const monShort = d.toLocaleDateString("en-US", { month: "short" });
    const fullLabel = d.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" });
    const dayOfWeek = d.getDay();
    const status = dayOfWeek === 5 || dayOfWeek === 6 ? "low" : "ok";
    out.push({
      key: iso,
      iso,
      wd: i === 0 ? "Today" : i === 1 ? "Tmrw" : wdShort,
      day: d.getDate(),
      mon: monShort,
      fullLabel,
      status,
    });
  }
  return out;
}

const SLOTS = [
  ["Lunch", "sun", [["12:00 PM"], ["12:30 PM"], ["1:00 PM", "full"], ["1:30 PM"], ["2:00 PM"], ["2:30 PM", "last"]]],
  ["Dinner", "moon", [["5:30 PM"], ["6:00 PM"], ["6:30 PM", "last"], ["7:00 PM"], ["7:30 PM"], ["8:00 PM", "full"], ["8:30 PM"], ["9:00 PM"], ["9:30 PM"]]],
];

const AREAS = [
  ["Main dining room", "Lively room beside the open kitchen", "hero", ""],
  ["Garden patio", "Heated · covered when it rains", "d5", ""],
  ["Chef’s counter", "Front-row seats · 2–4 guests", "d1", ""],
  ["Private room", "Groups of 8–20 · deposit applies", "d2", "8+"],
];

const OCCASIONS = [
  ["gift", "Birthday"],
  ["heart", "Anniversary"],
  ["sparkle", "Date night"],
  ["brief", "Business"],
  ["star", "Celebration"],
];

const DIETARY = ["Vegetarian", "Vegan", "Gluten-free", "Nut allergy", "Dairy-free", "Halal"];

/** Numbered section of the booking / quote forms. */
export const RvSec = ({ id, n, title, note, children }) => (
  <div className="rv-sec" id={id}>
    <div className="rv-sh"><span className="n">{n}</span><h3>{title}</h3>{note && <small>{note}</small>}</div>
    {children}
  </div>
);

/** Progress strip at the top of the booking / quote forms. */
export const RvProg = ({ steps, onStepClick }) => (
  <div className="rv-prog">
    {steps.map(([l, s, targetId], i) => (
      <span
        key={l}
        className={s}
        role={onStepClick ? "button" : undefined}
        tabIndex={onStepClick ? 0 : undefined}
        style={onStepClick ? { cursor: "pointer" } : undefined}
        onClick={onStepClick ? () => onStepClick(targetId, i) : undefined}
        onKeyDown={onStepClick ? (e) => (e.key === "Enter" || e.key === " ") && onStepClick(targetId, i) : undefined}
      >
        <i>{s === "done" ? <Icon name="check" size={13} /> : i + 1}</i><b>{l}</b>
      </span>
    ))}
  </div>
);

/** "Label | value" rows in the summary panels. */
export const SumRows = ({ rows }) => (
  <div className="rows">
    {rows.map(([i, a, b]) => <div key={a}><span className="ic2"><Icon name={i} size={16} /></span><span className="k">{a}</span><b>{b}</b></div>)}
  </div>
);

export function BookATable({ t }) {
  const params = useParams();
  const router = useRouter();
  const toast = useToast();
  const cart = useOptionalStorefrontCart();

  const locs = [
    `${t.name} · Flagship — ${t.addr}`,
    `${t.name} · Midtown — 330 W 42nd St, New York`,
    `${t.name} · Brooklyn — 1 Main St, Brooklyn`,
  ];

  const [days, setDays] = useState(FALLBACK_DAYS);
  const [showFullCalendar, setShowFullCalendar] = useState(false);
  const [location, setLocation] = useState(locs[0]);
  const [partySize, setPartySize] = useState(4);
  const [detailsTouched, setDetailsTouched] = useState(false);
  const [selectedDayIdx, setSelectedDayIdx] = useState(1);
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedArea, setSelectedArea] = useState(AREAS[0][0]);
  const [occasion, setOccasion] = useState("");
  const [dietary, setDietary] = useState([]);
  const [specialRequests, setSpecialRequests] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [smsReminder, setSmsReminder] = useState(true);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDays(buildUpcomingDays(showFullCalendar ? 30 : 14));
  }, [showFullCalendar]);

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!firstName && u.name) {
      const parts = String(u.name).trim().split(/\s+/);
      setFirstName(parts[0] || "");
      if (!lastName && parts.length > 1) setLastName(parts.slice(1).join(" "));
    }
    if (!phone && u.phone) setPhone(u.phone);
    if (!email && u.email) setEmail(u.email);
  }, [cart?.customer]);

  const activeDay = days[selectedDayIdx] || days[0];
  const hasGuestsAndDate = detailsTouched || Boolean(selectedTime);
  const hasTime = Boolean(selectedTime);
  const hasInfo = Boolean(firstName.trim() && lastName.trim() && phone.trim() && email.trim());

  const progSteps = [
    ["Details", hasGuestsAndDate ? "done" : "on", "rv-sec-1"],
    ["Time", hasTime ? "done" : hasGuestsAndDate ? "on" : "", "rv-sec-3"],
    ["Your info", hasInfo && hasTime ? "done" : hasTime ? "on" : "", "rv-sec-6"],
    ["Confirm", hasInfo && hasTime ? "on" : "", "rv-foot"],
  ];

  const toggleDietary = (label) => {
    setDietary((prev) => (prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]));
  };

  const occasionSummary = [occasion, ...dietary].filter(Boolean).join(" · ") || "Standard dining";
  const partyLabel = partySize === "9+" ? "9+ guests" : `${partySize} ${partySize === 1 ? "person" : "people"}`;
  const locShort = location.split("—")[0].replace(`${t.name} · `, "").trim();

  const handleConfirm = async (e) => {
    if (e) e.preventDefault();
    setError("");
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    const dateToValidate = activeDay?.iso || todayIsoLocal();
    const err =
      (!selectedTime ? "Please choose an available time slot." : null) ||
      validateNonPastDate(dateToValidate, "Reservation date") ||
      validatePersonName(firstName, "First name") ||
      validatePersonName(lastName, "Last name") ||
      validatePhone(phone, { required: true, label: "Mobile number" }) ||
      validateEmail(email, { required: true, label: "Email" });

    if (err) {
      setError(err);
      document.getElementById(!selectedTime ? "rv-sec-3" : "rv-sec-6")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        restaurantId: cart?.restaurantId,
        date: dateToValidate,
        dateLabel: activeDay?.fullLabel || dateToValidate,
        time: selectedTime,
        partySize: partySize === "9+" ? 10 : Number(partySize),
        partyLabel,
        location: `${selectedArea} (${locShort})`,
        seating: selectedArea,
        occasion: occasionSummary,
        specialRequests: specialRequests.trim(),
        customerName: fullName,
        customerPhone: phone.trim(),
        customerEmail: email.trim(),
        smsReminder,
        marketingOptIn,
        bookingCode: `SR-${String(Date.now()).slice(-5)}`,
      };

      let saved = payload;
      if (t._live?.isLive && cart?.restaurantId) {
        const res = await reservationAPI.create(payload, cart.tenantId);
        saved = { ...payload, ...(res.data || res.reservation || res) };
      }
      cart?.saveLastReservation?.(saved);
      toast?.("Table reservation confirmed!");
      const dest = params?.tenant
        ? `/site/${params.tenant}/reservation-confirmed`
        : `/storefront/${params?.theme || t.id || "masala"}/reservation-confirmed`;
      router.push(dest);
    } catch (errRes) {
      setError(errRes?.message || "Unable to confirm reservation. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <InfoHero t={t} kicker="Reserve your table" title="Book a table" sub={`Choose your guests, date and time — we’ll confirm instantly by text and email. Open daily ${t.hours}.`} k="d2" />
      <div className="sf-in rv">
        <Crumbs label="Book a table" right={<div className="ml-auto flex items-center gap-2 text-sm2"><span className="flex items-center gap-1.5"><Stars n={5} size={13} /><b>{t.rating}</b></span><span className="mut">· 1,240 bookings this month</span></div>} />
        <form onSubmit={handleConfirm} noValidate className="rv-wrap">
          <div className="rv-card">
            <RvProg
              steps={progSteps}
              onStepClick={(targetId) => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" })}
            />
            {error && (
              <div className="p-4 pb-0">
                <div className="err-sum"><Icon name="alert" size={16} /><span>{error}</span></div>
              </div>
            )}
            <RvSec id="rv-sec-1" n={1} title="Restaurant & party size">
              <div className="mb-4">
                <select className="sel" aria-label="Restaurant location" value={location} onChange={(e) => { setLocation(e.target.value); setDetailsTouched(true); }}>
                  {locs.map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="rv-party" role="group" aria-label="Party size">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button
                    type="button"
                    key={n}
                    className={`rv-opt ${partySize === n ? "on" : ""}`}
                    aria-pressed={partySize === n}
                    onClick={() => { setPartySize(n); setDetailsTouched(true); setError(""); }}
                  >
                    {n}
                  </button>
                ))}
                <button
                  type="button"
                  className={`rv-opt wide ${partySize === "9+" ? "on" : ""}`}
                  aria-pressed={partySize === "9+"}
                  onClick={() => {
                    setPartySize("9+");
                    setSelectedArea("Private room");
                    setDetailsTouched(true);
                    setError("");
                  }}
                >
                  9+ guests
                </button>
              </div>
              <div className="rv-note mt-3"><Icon name="info" size={16} /><span>Booking for 9 or more? We’ll seat you in the private room — <Go to="contact-us">send a group enquiry</Go> and our events team will reply within 24 hours.</span></div>
            </RvSec>

            <RvSec id="rv-sec-2" n={2} title="Choose a date" note="Bookings open 60 days ahead">
              <div className="rv-days" role="listbox" aria-label="Choose a date">
                {days.map((d, i) => (
                  <button
                    type="button"
                    key={d.key}
                    role="option"
                    aria-selected={selectedDayIdx === i}
                    className={`rv-day ${selectedDayIdx === i ? "on" : ""}`}
                    disabled={d.status === "no"}
                    onClick={() => { setSelectedDayIdx(i); setDetailsTouched(true); setError(""); }}
                  >
                    <small>{d.wd}</small><b>{d.day}</b><small>{d.mon}</small><i className={d.status} />
                  </button>
                ))}
              </div>
              <div className="rv-legend">
                <span><i className="ok" />Good availability</span>
                <span><i className="low" />Filling up</span>
                <span><i className="no" />Fully booked</span>
                <button
                  type="button"
                  className="ml-auto bg-transparent border-0 cursor-pointer flex items-center gap-1.5 font-b"
                  style={{ color: "var(--t-pri)" }}
                  onClick={() => setShowFullCalendar((v) => !v)}
                >
                  <Icon name="cal" size={14} /> {showFullCalendar ? "Show 14 days" : "Full calendar"}
                </button>
              </div>
            </RvSec>

            <RvSec id="rv-sec-3" n={3} title="Pick a time" note={`${activeDay?.fullLabel || "Select date"} · ${partyLabel}`}>
              {SLOTS.map(([g, i, list]) => (
                <div className="rv-slots" key={g}>
                  <h4><Icon name={i} size={14} />{g}</h4>
                  <div className="rv-grid">
                    {list.map(([tm, s]) => {
                      const isFull = s === "full";
                      const isOn = selectedTime === tm;
                      return (
                        <button
                          type="button"
                          key={tm}
                          className={`rv-slot ${isOn ? "on" : ""} ${isFull ? "full" : ""}`}
                          disabled={isFull}
                          aria-pressed={isOn}
                          aria-disabled={isFull || undefined}
                          onClick={() => { setSelectedTime(tm); setDetailsTouched(true); setError(""); }}
                        >
                          {tm}{s === "last" ? <small>1 table left</small> : isFull ? <small>Full</small> : null}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              <div className="rv-wait">
                <Icon name="bell" size={16} />
                <span>Looking for a sold-out slot? <b>Join the waitlist</b> — we’ll text you if a table opens up.</span>
                <button type="button" className="rv-chip sm" onClick={() => toast?.("Added to waitlist — enter your phone below to receive alerts.")}>
                  Join waitlist
                </button>
              </div>
            </RvSec>

            <RvSec id="rv-sec-4" n={4} title="Where would you like to sit?" note="Subject to availability">
              <div className="rv-areas" role="radiogroup" aria-label="Seating area">
                {AREAS.map(([a, d, k, tag]) => {
                  const on = selectedArea === a;
                  return (
                    <button
                      type="button"
                      key={a}
                      role="radio"
                      aria-checked={on}
                      className={`rv-area text-left ${on ? "on" : ""}`}
                      onClick={() => setSelectedArea(a)}
                    >
                      <P t={t} k={k} />
                      <div className="min-w-0"><b>{a}</b><small>{d}</small></div>
                      {tag && !on && <span className="rv-tag">{tag}</span>}
                      {on && <span className="ck"><Icon name="checkc" size={20} /></span>}
                    </button>
                  );
                })}
              </div>
            </RvSec>

            <RvSec id="rv-sec-5" n={5} title="Occasion & requests">
              <div className="rv-chips" role="group" aria-label="Occasion">
                {OCCASIONS.map(([i, l]) => {
                  const on = occasion === l;
                  return (
                    <button
                      type="button"
                      key={l}
                      className={`rv-chip ${on ? "on" : ""}`}
                      aria-pressed={on}
                      onClick={() => setOccasion(on ? "" : l)}
                    >
                      <Icon name={i} size={15} />{l}
                    </button>
                  );
                })}
              </div>
              <div className="lbl-up mut mt-4 mb-2">Dietary needs</div>
              <div className="rv-chips" role="group" aria-label="Dietary needs">
                {DIETARY.map((l) => {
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
                <Field label="Special requests (optional)">
                  <textarea
                    id="bk-requests"
                    className="ta"
                    rows={3}
                    placeholder="High chair, wheelchair access, a cake for the table…"
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  />
                </Field>
              </div>
            </RvSec>

            <RvSec id="rv-sec-6" n={6} title="Your details">
              <div className="rv-signin"><Icon name="user" size={16} /><span>Have an account? <Go to="sign-in">Sign in</Go> to fill this in and earn 50 points.</span></div>
              <div className="form mt-3">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <div className="field">
                    <label htmlFor="bk-first">First name *</label>
                    <input id="bk-first" name="given-name" autoComplete="given-name" required className="inp" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="bk-last">Last name *</label>
                    <input id="bk-last" name="family-name" autoComplete="family-name" required className="inp" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <div className="field">
                    <label htmlFor="bk-phone">Mobile *</label>
                    <input id="bk-phone" name="tel" type="tel" inputMode="tel" autoComplete="tel" required className="inp" placeholder="+1 (212) 555-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                  <div className="field">
                    <label htmlFor="bk-email">Email *</label>
                    <input id="bk-email" name="email" type="email" autoComplete="email" spellCheck={false} required className="inp" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                </div>
                <label className="ck"><input type="checkbox" checked={smsReminder} onChange={(e) => setSmsReminder(e.target.checked)} /><span className="text-sm2">Text me a reminder 3 hours before</span></label>
                <label className="ck"><input type="checkbox" checked={marketingOptIn} onChange={(e) => setMarketingOptIn(e.target.checked)} /><span className="text-sm2">Send me news and offers from {t.name}</span></label>
              </div>
            </RvSec>

            <div className="rv-foot" id="rv-foot">
              <span className="text-sm2 mut"><Icon name="shield" size={15} /> Your details are only shared with {t.name}.</span>
              <button type="submit" disabled={submitting} className="ll-btn p">
                {submitting ? "Confirming…" : "Confirm reservation"} <Icon name="arrowR" size={16} />
              </button>
            </div>
          </div>

          <aside className="rv-sum">
            <div className="ph"><P t={t} k="hero" /><div className="cap"><small>Your table at</small><b>{t.name}</b></div></div>
            <div className="rv-hold"><Icon name="timer" size={16} /><span>{selectedTime ? <>Holding <b>{selectedTime}</b> for you while you finish</> : "Select guests, date & time to hold your table"}</span></div>
            <SumRows rows={[
              ["users", "Guests", partyLabel],
              ["cal", "Date", activeDay?.fullLabel || "Select date"],
              ["clock", "Time", selectedTime ? `${selectedTime} · about 2 hours` : "Pick a slot"],
              ["table", "Seating", selectedArea],
              ["gift", "Occasion", occasionSummary],
              ["pin", "Location", locShort],
            ]} />
            <ul className="rv-pol">
              <li><Icon name="checkc" size={15} />No deposit or card needed for parties up to 8</li>
              <li><Icon name="checkc" size={15} />Free changes and cancellation until 24 hours before</li>
              <li><Icon name="info" size={15} />We hold your table for 15 minutes after the booking time</li>
            </ul>
            <button type="submit" disabled={submitting} className="ll-btn p rv-cta">
              <Icon name="cal" size={17} />{submitting ? "Booking…" : "Confirm reservation"}
            </button>
            <p className="rv-fine">By booking you agree to our reservation policy. Need help? Call <b>{t.phone}</b></p>
          </aside>
        </form>

        <div className="rv-band">
          <div className="ph"><P t={t} k="hero" /></div>
          <div className="tx">
            <Scr>Planning something bigger?</Scr>
            <h3>Private dining &amp; group bookings</h3>
            <p>A private room for 8–20 guests, set menus from $55 a person and a dedicated host for the evening.</p>
            <div className="flex items-center gap-2.5 flex-wrap">
              <Go to="contact-us" className="ll-btn w sm"><Icon name="mail" size={15} />Send an enquiry</Go>
              <Go to="catering" className="ll-btn o sm">View set menus</Go>
            </div>
          </div>
        </div>

        <div className="ll-rev-h"><h2>Good to know</h2></div>
        <Faq items={[["Can I change or cancel my booking?", "Yes — use the link in your confirmation text or email. Changes and cancellations are free until 24 hours before your booking."], ["What if I’m running late?", "We hold your table for 15 minutes. Running later? Call us and we’ll do our best to keep it for you."], ["Do you take walk-ins?", "Yes, the bar and patio are kept for walk-ins every evening, subject to space."], ["Is there a dress code?", "Smart casual. Come as you are — we just want you to enjoy the evening."]]} />
      </div>
    </>
  );
}

export function ReservationConfirmed({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const router = useRouter();
  const params = useParams();
  const res = cart?.lastReservation;

  const dateText = res?.dateLabel || res?.date || "Upcoming reservation";
  const timeText = res?.time || "Evening dining";
  const partyText = res?.partyLabel || (res?.partySize ? `${res.partySize} people` : "Table reserved");
  const seatingText = res?.seating || res?.location || "Main dining room";
  const contactText = res?.customerEmail
    ? `A confirmation has been sent to ${res.customerEmail}${res.customerPhone ? ` and ${res.customerPhone}` : ""}.`
    : "Your table reservation is confirmed with the host stand.";
  const code = res?.bookingCode || res?._id?.slice(-6)?.toUpperCase() || "SR-BOOKED";

  const handleDownloadIcs = () => {
    const dt = String(res?.date || "20261220").replace(/-/g, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:Table Reservation at ${t.name} (${partyText})`,
      `LOCATION:${t.addr}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DESCRIPTION:Reservation ${code} at ${timeText} - ${seatingText}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${t.id || "restaurant"}-reservation.ics`;
    a.click();
    URL.revokeObjectURL(url);
    toast?.("Calendar invite downloaded");
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.name} ${t.addr}`)}`;

  const handleCancel = () => {
    cart?.saveLastReservation?.(null);
    toast?.("Reservation cancelled");
    const dest = params?.tenant
      ? `/site/${params.tenant}/book-a-table`
      : `/storefront/${params?.theme || t.id || "masala"}/book-a-table`;
    router.push(dest);
  };

  return (
    <>
      <InfoHero t={t} kicker="See you soon" title="You’re booked!" sub={contactText} k="hero" />
      <div className="sf-in rv">
        <div className="rv-ticket">
          <div className="top"><span className="chk"><Icon name="check" size={30} /></span><div className="t1">Table confirmed</div><p>{t.name}{res?.customerName ? ` · ${res.customerName}` : ""}</p><span className="code">BOOKING {code}</span></div>
          <div className="rv-tg">
            {[["cal", "Date", dateText], ["clock", "Time", timeText], ["users", "Guests", partyText], ["table", "Seating", seatingText]].map(([i, a, b]) => (
              <div key={a}><Icon name={i} size={20} /><small>{a}</small><b>{b}</b></div>
            ))}
          </div>
          <div className="perf" />
          <div className="rv-tb">
            <div><Icon name="pin" size={18} /><div><b>{t.addr}</b><small>{t.phone} · Open {t.hours}</small></div></div>
            <div><Icon name="gift" size={18} /><div><b>{res?.occasion || "Standard dining"}</b><small>{res?.specialRequests ? `“${res.specialRequests}”` : "No special requests noted."}</small></div></div>
          </div>
          <div className="rv-acts">
            <button type="button" onClick={handleDownloadIcs} className="ll-btn p sm"><Icon name="cal" size={15} />Add to calendar</button>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="ll-btn o sm"><Icon name="nav" size={15} />Get directions</a>
            <Go to="book-a-table" className="ll-btn o sm"><Icon name="edit" size={15} />Change booking</Go>
            <button type="button" onClick={handleCancel} className="ll-btn o sm rv-x"><Icon name="x" size={15} />Cancel</button>
          </div>
        </div>
        <div className="rv-next">
          {[["msg", "Reminder by text", "We’ll text you 3 hours before with a link to change or cancel."], ["timer", "Table held 15 minutes", "Running late? Call us and we’ll try to hold it a little longer."], ["utensils", "Browse the menu", "Pre-order a birthday dessert so it’s ready when you arrive.", "category-listing"]].map(([i, a, b, g]) => {
            const body = <div className="card-b flex items-start gap-3"><span className="rv-ic"><Icon name={i} size={20} /></span><div><b>{a}</b><div className="text-sm2 mut mt-1">{b}</div></div></div>;
            return g ? <Go as="div" to={g} className="card" key={a}>{body}</Go> : <div className="card" key={a}>{body}</div>;
          })}
        </div>
      </div>
    </>
  );
}

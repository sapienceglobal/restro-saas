/* Book a table and Reservation confirmed. */
import { Ck, Field, Icon, Inp, Sel, Stars } from "@/components/ui";
import Go from "../Go";
import { Crumbs, InfoHero, P, Scr } from "../kit";
import { Faq } from "./info";

const DAYS = [["Fri", 20, "Nov", "low"], ["Sat", 21, "Nov", "ok"], ["Sun", 22, "Nov", "ok"], ["Mon", 23, "Nov", "ok"], ["Tue", 24, "Nov", "ok"], ["Wed", 25, "Nov", "low"], ["Thu", 26, "Nov", "no"], ["Fri", 27, "Nov", "low"], ["Sat", 28, "Nov", "ok"], ["Sun", 29, "Nov", "ok"], ["Mon", 30, "Nov", "ok"], ["Tue", 1, "Dec", "ok"], ["Wed", 2, "Dec", "ok"], ["Thu", 3, "Dec", "ok"]];
const SLOTS = [["Lunch", "sun", [["12:00 PM"], ["12:30 PM"], ["1:00 PM", "full"], ["1:30 PM"], ["2:00 PM"], ["2:30 PM", "last"]]], ["Dinner", "moon", [["5:30 PM"], ["6:00 PM"], ["6:30 PM", "last"], ["7:00 PM", "on"], ["7:30 PM", "full"], ["8:00 PM", "full"], ["8:30 PM"], ["9:00 PM"], ["9:30 PM"]]]];
const AREAS = [["Main dining room", "Lively room beside the open kitchen", "hero", true], ["Garden patio", "Heated · covered when it rains", "d5"], ["Chef’s counter", "Front-row seats · 2–4 guests", "d1"], ["Private room", "Groups of 8–20 · deposit applies", "d2", false, "8+"]];

/** Numbered section of the booking / quote forms. */
export const RvSec = ({ n, title, note, children }) => (
  <div className="rv-sec">
    <div className="rv-sh"><span className="n">{n}</span><h3>{title}</h3>{note && <small>{note}</small>}</div>
    {children}
  </div>
);
/** Progress strip at the top of the booking / quote forms. */
export const RvProg = ({ steps }) => (
  <div className="rv-prog">
    {steps.map(([l, s], i) => <span key={l} className={s}><i>{s === "done" ? <Icon name="check" size={13} /> : i + 1}</i><b>{l}</b></span>)}
  </div>
);
/** "Label | value" rows in the summary panels. */
export const SumRows = ({ rows }) => (
  <div className="rows">
    {rows.map(([i, a, b]) => <div key={a}><span className="ic2"><Icon name={i} size={16} /></span><span className="k">{a}</span><b>{b}</b></div>)}
  </div>
);

export function BookATable({ t }) {
  const locs = [`${t.name} · Flagship — ${t.addr}`, `${t.name} · Midtown — 330 W 42nd St, New York`, `${t.name} · Brooklyn — 1 Main St, Brooklyn`];
  return (
    <>
      <InfoHero t={t} kicker="Reserve your table" title="Book a table" sub={`Choose your guests, date and time — we’ll confirm instantly by text and email. Open daily ${t.hours}.`} k="d2" />
      <div className="sf-in rv">
        <Crumbs label="Book a table" right={<div className="ml-auto flex items-center gap-2 text-sm2"><span className="flex items-center gap-1.5"><Stars n={5} size={13} /><b>{t.rating}</b></span><span className="mut">· 1,240 bookings this month</span></div>} />
        <div className="rv-wrap">
          <div className="rv-card">
            <RvProg steps={[["Details", "done"], ["Time", "done"], ["Your info", "on"], ["Confirm", ""]]} />
            <RvSec n={1} title="Restaurant & party size">
              <div className="mb-4"><Sel options={locs} /></div>
              <div className="rv-party">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <button type="button" key={n} className={`rv-opt ${n === 4 ? "on" : ""}`} aria-pressed={n === 4}>{n}</button>)}
                <button type="button" className="rv-opt wide">9+ guests</button>
              </div>
              <div className="rv-note mt-3"><Icon name="info" size={16} /><span>Booking for 9 or more? We’ll seat you in the private room — <Go to="contact-us">send a group enquiry</Go> and our events team will reply within 24 hours.</span></div>
            </RvSec>
            <RvSec n={2} title="Choose a date" note="Bookings open 60 days ahead">
              <div className="rv-days" role="listbox" aria-label="Choose a date">
                {DAYS.map(([w, d, m, a], i) => (
                  <button type="button" key={`${m}${d}`} className={`rv-day ${i === 1 ? "on" : ""}`} disabled={a === "no"}>
                    <small>{i === 0 ? "Today" : i === 1 ? "Tmrw" : w}</small><b>{d}</b><small>{m}</small><i className={a} />
                  </button>
                ))}
              </div>
              <div className="rv-legend"><span><i className="ok" />Good availability</span><span><i className="low" />Filling up</span><span><i className="no" />Fully booked</span><a className="ml-auto"><Icon name="cal" size={14} /> Full calendar</a></div>
            </RvSec>
            <RvSec n={3} title="Pick a time" note="Saturday, 21 November · 4 guests">
              {SLOTS.map(([g, i, list]) => (
                <div className="rv-slots" key={g}>
                  <h4><Icon name={i} size={14} />{g}</h4>
                  <div className="rv-grid">
                    {list.map(([tm, s]) => (
                      <button type="button" key={tm} className={`rv-slot ${s === "on" ? "on" : ""} ${s === "full" ? "full" : ""}`} disabled={s === "full"} aria-disabled={s === "full" || undefined}>
                        {tm}{s === "last" ? <small>1 table left</small> : s === "full" ? <small>Full</small> : null}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="rv-wait"><Icon name="bell" size={16} /><span>7:30 PM or 8:00 PM fully booked? <b>Join the waitlist</b> — we’ll text you if a table opens up.</span><button type="button" className="rv-chip sm">Join waitlist</button></div>
            </RvSec>
            <RvSec n={4} title="Where would you like to sit?" note="Subject to availability">
              <div className="rv-areas">
                {AREAS.map(([a, d, k, on, tag]) => (
                  <label className={`rv-area ${on ? "on" : ""}`} key={a}>
                    <P t={t} k={k} />
                    <div className="min-w-0"><b>{a}</b><small>{d}</small></div>
                    {tag && <span className="rv-tag">{tag}</span>}
                    {on && <span className="ck"><Icon name="checkc" size={20} /></span>}
                  </label>
                ))}
              </div>
            </RvSec>
            <RvSec n={5} title="Occasion & requests">
              <div className="rv-chips">{[["gift", "Birthday", 1], ["heart", "Anniversary"], ["sparkle", "Date night"], ["brief", "Business"], ["star", "Celebration"]].map(([i, l, on]) => <button type="button" key={l} className={`rv-chip ${on ? "on" : ""}`}><Icon name={i} size={15} />{l}</button>)}</div>
              <div className="lbl-up mut mt-4 mb-2">Dietary needs</div>
              <div className="rv-chips">{["Vegetarian", "Vegan", "Gluten-free", "Nut allergy", "Dairy-free", "Halal"].map((l, i) => <button type="button" key={l} className={`rv-chip sm ${i === 2 ? "on" : ""}`}>{l}</button>)}</div>
              <div className="mt-4"><Field label="Special requests (optional)"><textarea className="ta" rows={3} placeholder="High chair, wheelchair access, a cake for the table…" defaultValue="Birthday dinner — could we have a quiet table? We’ll bring a cake." /></Field></div>
            </RvSec>
            <RvSec n={6} title="Your details">
              <div className="rv-signin"><Icon name="user" size={16} /><span>Have an account? <Go to="sign-in">Sign in</Go> to fill this in and earn 50 points.</span></div>
              <div className="form mt-3">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="First name"><Inp placeholder="First name" value="Priya" /></Field><Field label="Last name"><Inp placeholder="Last name" value="Nair" /></Field></div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="Mobile"><Inp placeholder="+1 (212) 555-0000" value="+1 (917) 555-0142" type="tel" /></Field><Field label="Email"><Inp placeholder="you@example.com" value="priya.nair@email.com" type="email" /></Field></div>
                <Ck on><span className="text-sm2">Text me a reminder 3 hours before</span></Ck>
                <Ck><span className="text-sm2">Send me news and offers from {t.name}</span></Ck>
              </div>
            </RvSec>
            <div className="rv-foot"><span className="text-sm2 mut"><Icon name="shield" size={15} /> Your details are only shared with {t.name}.</span><Go to="reservation-confirmed" className="ll-btn p">Confirm reservation <Icon name="arrowR" size={16} /></Go></div>
          </div>

          <aside className="rv-sum">
            <div className="ph"><P t={t} k="hero" /><div className="cap"><small>Your table at</small><b>{t.name}</b></div></div>
            <div className="rv-hold"><Icon name="timer" size={16} /><span>We’re holding this table for you for <b>9:42</b></span></div>
            <SumRows rows={[["users", "Guests", "4 people"], ["cal", "Date", "Saturday, 21 November"], ["clock", "Time", "7:00 PM · about 2 hours"], ["table", "Seating", "Main dining room"], ["gift", "Occasion", "Birthday · gluten-free"], ["pin", "Location", `Flagship · ${t.addr.split(",")[0]}`]]} />
            <ul className="rv-pol">
              <li><Icon name="checkc" size={15} />No deposit or card needed for parties up to 8</li>
              <li><Icon name="checkc" size={15} />Free changes and cancellation until 24 hours before</li>
              <li><Icon name="info" size={15} />We hold your table for 15 minutes after the booking time</li>
            </ul>
            <Go to="reservation-confirmed" className="ll-btn p rv-cta"><Icon name="cal" size={17} />Confirm reservation</Go>
            <p className="rv-fine">By booking you agree to our reservation policy. Need help? Call <b>{t.phone}</b></p>
          </aside>
        </div>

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
  return (
    <>
      <InfoHero t={t} kicker="See you soon" title="You’re booked!" sub="A confirmation has been sent to priya.nair@email.com and +1 (917) 555-0142." k="hero" />
      <div className="sf-in rv">
        <div className="rv-ticket">
          <div className="top"><span className="chk"><Icon name="check" size={30} /></span><div className="t1">Table confirmed</div><p>{t.name} · Flagship</p><span className="code">BOOKING SR-48271</span></div>
          <div className="rv-tg">{[["cal", "Date", "Sat, 21 Nov"], ["clock", "Time", "7:00 PM"], ["users", "Guests", "4 people"], ["table", "Seating", "Main dining"]].map(([i, a, b]) => <div key={a}><Icon name={i} size={20} /><small>{a}</small><b>{b}</b></div>)}</div>
          <div className="perf" />
          <div className="rv-tb">
            <div><Icon name="pin" size={18} /><div><b>{t.addr}</b><small>{t.phone} · Open {t.hours}</small></div></div>
            <div><Icon name="gift" size={18} /><div><b>Birthday · gluten-free</b><small>“Birthday dinner — could we have a quiet table? We’ll bring a cake.”</small></div></div>
          </div>
          <div className="rv-acts">
            <a className="ll-btn p sm"><Icon name="cal" size={15} />Add to calendar</a>
            <a className="ll-btn o sm"><Icon name="nav" size={15} />Get directions</a>
            <Go to="book-a-table" className="ll-btn o sm"><Icon name="edit" size={15} />Change booking</Go>
            <a className="ll-btn o sm rv-x"><Icon name="x" size={15} />Cancel</a>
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

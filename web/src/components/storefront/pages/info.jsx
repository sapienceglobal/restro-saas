/* Contact us and About us. */
import { Av, Ck, Field, Icon, Inp, MapSvg } from "@/components/ui";
import { ToastForm } from "@/components/ui/interactive";
import { money as $, num } from "@/lib/themes";
import Go from "../Go";
import { Crumbs, InfoHero, P, Scr } from "../kit";

const FAQ = [
  ["Do you take reservations?", "Yes — book online up to 30 days ahead, or call us for parties of 8 or more."],
  ["Do you deliver to my area?", "We deliver within about 8 km. Enter your address on the Order Online page to check."],
  ["Can you cater large events?", "Absolutely. Send us the date, guest count and location and we’ll send a quote within 24 hours."],
  ["Do you have vegetarian options?", "Many dishes are vegetarian and clearly marked. Ask us about vegan and gluten-free choices."],
];
export const Faq = ({ items }) => (
  <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
    {items.map(([q, a], i) => (
      <details className="card" open={i === 0} key={q}>
        <summary className="card-b font-b cursor-pointer">{q}</summary>
        <div className="card-b" style={{ paddingTop: 0, color: "var(--t-ink2)" }}>{a}</div>
      </details>
    ))}
  </div>
);

export function ContactUs({ t }) {
  const mail = `hello@${t.name.toLowerCase().replace(/[^a-z]+/g, "")}.com`;
  return (
    <>
      <InfoHero t={t} kicker="We’d love to hear from you" title="Contact us" sub="Questions, feedback, catering or private events — our team replies within one business day." k="d2" />
      <div className="sf-in">
        <Crumbs label="Contact us" />
        <div className="ll-strip" style={{ marginTop: 28 }}>
          {[["pin", "Visit us", t.addr], ["call", "Call us", t.phone], ["mail", "Email us", mail], ["clock", "Open daily", t.hours]].map(([i, a, b]) => (
            <div key={a}><Icon name={i} size={28} /><div className="min-w-0"><b>{a}</b><div className="text-sm2" style={{ color: "var(--t-ink2)", overflowWrap: "anywhere" }}>{b}</div></div></div>
          ))}
        </div>
        <div className="sf-2col even" style={{ marginTop: 32, gap: 28 }}>
          <div className="card"><div className="card-b" style={{ padding: 28 }}>
            <Scr style={{ fontSize: 26 }}>Send us a message</Scr>
            <div className="ll-h" style={{ textAlign: "left", fontSize: 28, marginTop: 4 }}>Get in <em>touch</em></div>
            <ToastForm className="form mt-5" toast="Thanks! We’ll reply within one business day.">
              <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                <Field label="Full name"><Inp placeholder="Your name" id="c-name" required /></Field>
                <Field label="Phone"><Inp placeholder="+1 (212) 555-0000" type="tel" id="c-phone" /></Field>
              </div>
              <Field label="Email"><Inp placeholder="you@example.com" type="email" id="c-email" required /></Field>
              <Field label="What’s it about?">
                <select className="sel" id="c-topic" defaultValue="General question">
                  {["General question", "Feedback on an order", "Catering & private events", "Table reservation", "Careers"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </Field>
              <Field label="Message"><textarea className="ta" id="c-msg" rows={5} placeholder="How can we help?" required /></Field>
              <Ck on><span className="text-sm2">Email me a copy of this message</span></Ck>
              <button className="ll-btn p" type="submit" style={{ justifyContent: "center" }}><Icon name="send" size={17} />Send message</button>
            </ToastForm>
          </div></div>
          <div className="flex flex-col gap-4">
            <div className="card overflow-hidden">
              <MapSvg h={300} pins={[{ x: 200, y: 120, big: 1, c: t.c.pri, t: t.name }]} />
              <div className="card-b flex items-center justify-between flex-wrap gap-2"><div><b>{t.name}</b><div className="text-sm2 mut">{t.addr}</div></div><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${t.name} ${t.addr}`)}`} target="_blank" rel="noopener noreferrer" className="ll-btn p sm"><Icon name="nav" size={15} />Get directions</a></div>
            </div>
            <div className="ll-story" style={{ marginTop: 0, gridTemplateColumns: "1fr" }}>
              <div className="r" style={{ minHeight: 0 }}>
                <Scr style={{ fontSize: 22 }}>Planning something special?</Scr>
                <h3 style={{ fontSize: 28 }}>Catering &amp; private events</h3>
                <p className="text-sm2" style={{ opacity: 0.88 }}>Weddings, office lunches and private dining for 10–300 guests.</p>
                <div><Go to="catering" className="ll-btn w sm">Request a quote <Icon name="chevR" size={14} /></Go></div>
              </div>
            </div>
            <div className="card"><div className="card-b">
              <b>Follow us</b>
              <div className="flex items-center gap-2 mt-3">
                {[["globe", "#1877F2", "Facebook"], ["camera", "#E1306C", "Instagram"], ["msg", "#25D366", "WhatsApp"], ["star", "#E9A21B", "Google reviews"]].map(([i, c, l]) => <span key={l} className="ll-soc" style={{ background: c, width: 42, height: 42 }} title={l}><Icon name={i} size={18} /></span>)}
              </div>
            </div></div>
          </div>
        </div>
        <div className="ll-rev-h"><h2>Frequently asked questions</h2></div>
        <Faq items={FAQ} />
      </div>
    </>
  );
}

export function AboutUs({ t }) {
  const sigDishes = (t.menu || []).slice(0, 3);
  return (
    <>
      <InfoHero t={t} kicker="Our story" title={`About ${t.name}`} sub={`${t.tagline}. ${t.sub}`} k="hero" />
      <div className="sf-in">
        <Crumbs label="About us" />
        <div className="ll-story">
          <div className="l">
            <Scr style={{ fontSize: 28 }}>Our craft</Scr>
            <h3>Cooking with <em>heart &amp; heritage</em></h3>
            <p className="text-sm2" style={{ color: "var(--t-ink2)", lineHeight: 1.7 }}>
              {t.name} brings authentic {t.cuisine.toLowerCase()} cooking to {t.addr}. Every dish is prepared from scratch daily using carefully sourced ingredients and traditional technique.
            </p>
            {[["chef", "Authentic recipes", "Prepared from scratch daily in our kitchen."], ["sparkle", "Fresh ingredients", "Selected seasonal produce and aromatic spices."], ["heart", "Warm hospitality", "Crafted for family dinners, pickup, and celebrations."]].map(([i, a, b]) => (
              <div className="ll-feat" key={a}><span className="ic2"><Icon name={i} size={17} /></span><div><b>{a}</b><div className="text-xs2 mut">{b}</div></div></div>
            ))}
          </div>
          <div className="m"><P t={t} k="d2" /><div className="ll-years"><b>Fresh</b>Prepared<br />daily</div></div>
          <div className="r">
            <Scr style={{ fontSize: 24 }}>At a glance</Scr>
            <h3>Made to order</h3>
            <div className="grid grid-cols-2 mt-2" style={{ gap: 14 }}>
              {[[num(t.reviews), "Guest reviews"], [t.rating, "Average rating"], [String(t.cats?.length || 6), "Menu categories"], [String(t.menu?.length || 8), "Signature dishes"]].map(([a, b]) => (
                <div key={b}><div style={{ fontSize: 30, fontWeight: 900, color: "var(--t-hl)" }}>{a}</div><div className="text-xs2" style={{ opacity: 0.85 }}>{b}</div></div>
              ))}
            </div>
          </div>
        </div>
        <div className="ll-sh"><h2>Guest <em>Favourites</em></h2><Go to="menu-landing">Order now <Icon name="arrowR" size={15} /></Go></div>
        <div className="ll-sig">
          {sigDishes.map((d) => (
            <Go as="div" to="menu-landing" className="ll-dish" key={d._id || d.n}>
              <div className="pimg"><P t={t} k={d.img} style={{ position: "absolute", inset: 0, height: "100%" }} /></div>
              <div className="bd flex items-center justify-between gap-3" style={{ flexDirection: "row" }}>
                <div>
                  <div className="nm">{d.n}</div>
                  <div className="text-sm2 mut">{d.cat || t.cuisine}</div>
                </div>
                <b className="pr">{$(d.p)}</b>
              </div>
            </Go>
          ))}
        </div>
        <div className="ll-sh"><h2>From our <em>kitchen</em></h2><Go to="menu-landing">Order now <Icon name="arrowR" size={15} /></Go></div>
        <div className="grid grid-cols-4 tab:grid-cols-2 mob:grid-cols-1" style={{ gap: 12 }}>
          {["d3", "d4", "d6", "d8"].map((k) => <P key={k} t={t} k={k} style={{ aspectRatio: 1, borderRadius: 18 }} />)}
        </div>
        <div className="ll-deliv">
          <div className="flex flex-col gap-2"><Scr>Come visit us</Scr><div className="td" style={{ fontSize: 34, color: "#fff" }}>{t.addr}</div><p style={{ opacity: 0.88 }}>Open daily {t.hours}</p></div>
          <div className="flex items-center gap-3 flex-wrap">
            <Go to="book-a-table" className="ll-btn w"><Icon name="cal" size={16} />Book a table</Go>
            <Go to="contact-us" className="ll-btn o"><Icon name="mail" size={16} />Contact us</Go>
          </div>
        </div>
      </div>
    </>
  );
}

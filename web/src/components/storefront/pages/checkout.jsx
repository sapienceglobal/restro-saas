/* Sign-in and checkout flow: auth, checkout steps, dine-in, payment, confirmation, tracking. */
import { Alert, Av, Btn, Card, Ck, Empty, Field, Icon, Inp, InpGroup, InpIcon, MapSvg, Rd, Sq, Srow, St, Stars, Steps, Ta, Tg, Timeline } from "@/components/ui";
import { Chips, Opts, Seg, ToastOn } from "@/components/ui/interactive";
import Go from "../Go";
import { $, Cats, MenuBlock, P, Page, Summary, Td, subtotal, total } from "../kit";

/* ---------- Shared wrappers ---------- */
const Checkout = ({ t, step, sumProps = {}, children }) => (
  <Page t={t} title="Checkout" k="d2">
    <div className="mb-6"><Steps steps={["Details", "Delivery", "Time", "Payment"]} cur={step} /></div>
    <div className="sf-2col"><div className="flex flex-col gap-4">{children}</div><Summary t={t} {...sumProps} /></div>
  </Page>
);
const Auth = ({ t, title, sub, children }) => (
  <section className="relative grid place-items-center" style={{ minHeight: 640, padding: "40px 16px" }}>
    <div className="absolute inset-0">
      <P t={t} k="hero" style={{ height: "100%" }} />
      <div className="absolute inset-0" style={{ background: "color-mix(in srgb,var(--t-dark) 70%,transparent)" }} />
    </div>
    <div className="card relative" style={{ width: "min(440px,100%)", boxShadow: "0 30px 80px rgba(0,0,0,.35)" }}>
      <div className="card-b" style={{ padding: 32 }}>
        <div className="text-center">
          <span className="mono-logo" style={{ margin: "auto", width: 56, height: 56, fontSize: 26 }}>{t.name[0]}</span>
          <Td size={30} className="mt-4">{title}</Td>
          <p className="mut text-sm2 mt-2">{sub}</p>
        </div>
        <div className="form mt-6">{children}</div>
      </div>
    </div>
  </section>
);
const GoBtn = ({ to, kind, icon, children }) => (
  <Go as="button" to={to} className={`btn ${kind}`}>{icon && <Icon name={icon} size={kind.includes("sm") ? 15 : 17} />}<span>{children}</span></Go>
);
const BackNext = ({ back, next, nextLabel = "Continue" }) => (
  <div className="flex items-center justify-between">
    <GoBtn to={back} kind="ghost" icon="arrowL">Back</GoBtn>
    <GoBtn to={next} kind="primary lg" icon="arrowR">{nextLabel}</GoBtn>
  </div>
);
const OrLine = () => <div className="flex items-center gap-3 mut text-sm2"><span className="dvd flex-1" />or<span className="dvd flex-1" /></div>;

/* ---------- Auth ---------- */
export const SignIn = ({ t }) => (
  <Auth t={t} title="Welcome back" sub="Sign in to earn points and reorder in one tap.">
    <Seg options={["Phone", "Email"]} full />
    <Field label="Mobile number"><InpGroup pre="+1" value="212 555 0142" /></Field>
    <GoBtn to="otp-verification" kind="primary lg btn-block">Send code</GoBtn>
    <OrLine />
    <Btn kind="dark lg btn-block">Continue with Apple</Btn>
    <Btn kind="lg btn-block" icon="globe">Continue with Google</Btn>
    <p className="text-sm2 text-center mut">New here? <Go to="sign-up">Create an account</Go> · <Go to="guest-checkout">Guest checkout</Go></p>
  </Auth>
);
export const SignUp = ({ t }) => (
  <Auth t={t} title={`Join ${t.name} Rewards`} sub="Get 200 bonus points on your first order.">
    <div className="grid grid-cols-2 gap-4"><Field label="First name"><Inp value="Aisha" /></Field><Field label="Last name"><Inp value="Khan" /></Field></div>
    <Field label="Mobile number"><InpGroup pre="+1" value="212 555 0142" /></Field>
    <div className="field err"><label>Email</label><Inp value="aisha.k@example" /><div className="hint"><Icon name="alert" size={12} /> Enter a valid email like name@example.com</div></div>
    <Field label="Birthday (optional)" hint="A treat on us every birthday"><Inp placeholder="MM / DD" /></Field>
    <Ck on><span className="text-sm2">Email &amp; push offers (optional)</span></Ck>
    <GoBtn to="otp-verification" kind="primary lg btn-block">Create account</GoBtn>
    <p className="text-xs2 mut text-center">By continuing you agree to the Terms and Privacy Policy.</p>
  </Auth>
);
export const OtpVerification = ({ t }) => (
  <Auth t={t} title="Enter your code" sub="We sent a 6-digit code to +1 212 ••• 0142">
    <div className="flex items-center gap-2 justify-center">
      {[7, 3, 9, 1, "", ""].map((d, i) => (
        <input key={i} className="inp text-center" style={{ flex: 1, minWidth: 0, maxWidth: 50, padding: 0, height: 58, fontSize: 24, fontWeight: 800, borderColor: i === 4 ? "var(--t-pri)" : undefined }} defaultValue={d} maxLength={1} inputMode="numeric" aria-label={`Digit ${i + 1}`} />
      ))}
    </div>
    <GoBtn to="checkout" kind="primary lg btn-block">Verify</GoBtn>
    <p className="text-sm2 text-center mut">Didn’t get it? Resend in <b>0:27</b> · <Go to="sign-in">Change number</Go></p>
  </Auth>
);

/* ---------- Checkout steps ---------- */
export const GuestCheckout = ({ t }) => (
  <Checkout t={t} step={0}>
    <Card title="Contact details">
      <div className="form">
        <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="First name"><Inp value="Aisha" /></Field><Field label="Last name"><Inp value="Khan" /></Field></div>
        <Field label="Mobile number" hint="Order updates only"><InpGroup pre="+1" value="212 555 0142" /></Field>
        <Field label="Email" hint="Your receipt goes here"><Inp value="aisha.k@example.com" /></Field>
        <Ck><span className="text-sm2">Create an account and earn {Math.round(total(t) * 10)} points on this order</span></Ck>
      </div>
    </Card>
    <Card><div className="flex items-center justify-between flex-wrap gap-2"><span className="text-sm2 mut">Have an account? Use saved addresses and rewards.</span><GoBtn to="sign-in" kind="sm">Sign in</GoBtn></div></Card>
    <div className="flex justify-end"><GoBtn to="delivery-address" kind="primary lg" icon="arrowR">Continue to delivery</GoBtn></div>
  </Checkout>
);
export const DeliveryAddress = ({ t }) => (
  <Checkout t={t} step={1}>
    <Card title="Where should we deliver?">
      <MapSvg h={210} pins={[{ x: 230, y: 100, big: 1, c: t.c.pri, t: "Deliver here" }]} />
      <div className="form mt-4">
        <Field label="Address"><InpIcon icon="search" value="55 Bleecker St, New York, NY 10012" /></Field>
        <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="Apt / floor"><Inp value="Apt 4B" /></Field><Field label="Label"><Seg options={["Home", "Work", "Other"]} /></Field></div>
        <Alert tone="ok" title="You’re in our delivery zone">Delivery fee $3.99 · 30–40 min</Alert>
      </div>
    </Card>
    <Card title="Saved addresses">
      {[["Home", "55 Bleecker St, Apt 4B"], ["Work", "500 7th Ave, Floor 12"]].map(([a, b], i) => (
        <label className="srow" key={a}><Rd name="addr" on={i === 0} /><div className="flex-1 min-w-0"><div className="t">{a}</div><div className="d">{b}</div></div></label>
      ))}
    </Card>
    <BackNext back="guest-checkout" next="delivery-instructions" />
  </Checkout>
);
export const DeliveryInstructions = ({ t }) => (
  <Checkout t={t} step={1}>
    <Card title="Drop-off preference">
      <Opts className="grid grid-cols-2 gap-4 mob:grid-cols-1" active={1}>{[["Hand it to me", "user"], ["Leave at door", "home"], ["Meet in lobby", "building"], ["Call on arrival", "call"]].map(([a, i]) => <div key={a} className="flex items-center gap-2.5"><Icon name={i} size={20} /><b className="text-sm2">{a}</b></div>)}</Opts>
      <div className="form mt-4">
        <Field label="Note for the rider" hint="120 characters max"><Ta value="Side door on Thompson St. Please knock softly." rows={3} /></Field>
        <Field label="Buzzer code"><Inp placeholder="Optional" value="4B" /></Field>
        <Srow title="Contactless delivery" desc="Rider leaves the order and sends a photo"><Tg on /></Srow>
      </div>
    </Card>
    <BackNext back="delivery-address" next="pickup-scheduling" />
  </Checkout>
);
export const PickupScheduling = ({ t }) => (
  <Checkout t={t} step={2}>
    <Card title="When would you like it?">
      <Seg options={["ASAP · 30–40 min", "Schedule for later"]} active={1} full />
      <div className="font-b text-sm2 mt-4 mb-2">Day</div>
      <Chips options={["Today", "Tomorrow", "Sat 21", "Sun 22", "Mon 23"]} />
      <div className="font-b text-sm2 mt-4 mb-2">Time</div>
      <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1">
        {["6:00", "6:15", "6:30", "6:45", "7:00", "7:15", "7:30", "7:45"].map((x, i) => <button type="button" key={x} className={`btn ${i === 3 ? "primary" : ""} ${i === 5 ? "disabled" : ""}`}>{x} PM{i === 5 ? " · Full" : ""}</button>)}
      </div>
    </Card>
    <Alert tone="info" title="Scheduled for today, 6:45 PM">We’ll start cooking about 25 minutes before.</Alert>
    <BackNext back="delivery-instructions" next="tip-selection" nextLabel="Continue to payment" />
  </Checkout>
);
export const TipSelection = ({ t }) => {
  const s = subtotal(t);
  return (
    <Checkout t={t} step={3} sumProps={{ tip: 1 }}>
      <Card title="Say thanks to the team">
        <p className="text-sm2 mut mb-4">100% of tips go to the kitchen and your rider.</p>
        <Opts className="grid grid-cols-4 gap-4 tab:grid-cols-2" optClass="text-center" active={1}>{["10%", "15%", "20%", "Custom"].map((p, i) => <div key={p}><div className="text-[18px] font-b">{p}</div><div className="text-xs2 mut">{i < 3 ? $(s * [0.1, 0.15, 0.2][i]) : "Any amount"}</div></div>)}</Opts>
        <div className="mt-3"><Ck><span className="text-sm2">No tip this time</span></Ck></div>
      </Card>
      <BackNext back="pickup-scheduling" next="payment-selection" nextLabel="Continue to payment" />
    </Checkout>
  );
};
export const PaymentSelection = ({ t }) => (
  <Checkout t={t} step={3} sumProps={{ tip: 1 }}>
    <Card title="Payment method">
      <Opts>
        {[["card", "Visa •• 4242", "Expires 08/28"], ["phone", "Apple Pay", ""], ["globe", "Google Pay", ""], ["wallet", `${t.name} wallet`, "Balance $18.40"], ["plus", "Add new card", ""]].map(([i, a, d]) => (
          <div key={a} className="flex items-center gap-3"><Sq icon={i} tone="n" /><div><div className="font-b text-sm2">{a}</div>{d && <div className="text-xs2 mut">{d}</div>}</div></div>
        ))}
      </Opts>
      <div className="card mt-4" style={{ background: "var(--t-soft)" }}>
        <div className="card-b">
          <div className="font-b text-sm2 mb-2">Card details</div>
          <div className="card p-3"><div className="flex items-center gap-2.5 mut text-sm2"><Icon name="card" size={18} /><span className="flex-1">1234 1234 1234 1234</span><span>MM / YY</span><span>CVC</span></div></div>
          <div className="text-xs2 mut mt-2"><Icon name="lock" size={12} /> Hosted securely by the payment provider</div>
        </div>
      </div>
      <div className="mt-4"><Srow title="Use 500 points (−$5.00)" desc="You have 6,420 points"><Tg /></Srow></div>
    </Card>
    <div className="flex items-center justify-between">
      <GoBtn to="tip-selection" kind="ghost" icon="arrowL">Back</GoBtn>
      <GoBtn to="payment-result" kind="primary lg" icon="lock">Pay now</GoBtn>
    </div>
  </Checkout>
);
export const CheckoutReview = ({ t }) => (
  <Page t={t} title="Review & place order" k="d2">
    <div className="sf-2col">
      <div className="flex flex-col gap-3">
        {[["user", "Contact", "Aisha Khan · +1 212 555 0142", "guest-checkout"], ["pin", "Delivery", "55 Bleecker St, Apt 4B · Leave at door", "delivery-address"], ["clock", "Time", "ASAP · 30–40 min", "pickup-scheduling"], ["heart", "Tip", "15%", "tip-selection"], ["card", "Payment", "Visa •• 4242", "payment-selection"]].map(([i, a, d, g]) => (
          <div className="card" key={a}><div className="card-b flex items-center gap-3"><Sq icon={i} /><div className="flex-1 min-w-0"><div className="text-xs2 mut">{a}</div><div className="font-b text-sm2">{d}</div></div><GoBtn to={g} kind="sm ghost">Change</GoBtn></div></div>
        ))}
        <Alert tone="warn" title="A price changed">{t.menu[1].n} is now {$(t.menu[1].p)}. Your total has been updated.</Alert>
      </div>
      <Summary t={t} tip cta={<GoBtn to="payment-result" kind="primary lg btn-block" icon="lock">Place order</GoBtn>} />
    </div>
  </Page>
);
export const PaymentResult = ({ t }) => (
  <Page t={t}>
    <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
      <div className="card-b text-center" style={{ padding: 40 }}>
        <Empty icon="xc" title="Payment declined" text="Your bank declined the charge (insufficient funds). You haven’t been charged and your order hasn’t been placed." tone="bad" style={{ padding: 0 }}>
          <div className="flex flex-col gap-2">
            <GoBtn to="payment-selection" kind="primary lg btn-block" icon="card">Try another card</GoBtn>
            <GoBtn to="order-confirmation" kind="lg btn-block" icon="refresh">Retry Visa •• 4242</GoBtn>
            <Btn kind="dark lg btn-block">Pay with Apple Pay</Btn>
          </div>
        </Empty>
        <div className="text-xs2 mut mt-4">Ref PAY-7F3A · your cart is held for 10:00 min</div>
      </div>
    </div>
  </Page>
);
export const OrderConfirmation = ({ t }) => (
  <Page t={t}>
    <div style={{ maxWidth: 760, margin: "0 auto" }}>
      <div className="card overflow-hidden">
        <P t={t} k="hero" style={{ height: 220 }} />
        <div className="card-b text-center" style={{ padding: 32 }}>
          <div className="sq" style={{ width: 80, height: 80, borderRadius: "50%", margin: "-72px auto 0", background: "var(--ok)", color: "#fff", border: "6px solid var(--t-surface)" }}><Icon name="check" size={38} /></div>
          <Td size={40} className="mt-4">Order confirmed!</Td>
          <p className="mut mt-2">Thanks Aisha — {t.name} received order <b>#SR-10492</b>.</p>
          <div className="grid grid-cols-3 gap-4 mt-6 mob:grid-cols-1">
            {[["Arriving", "7:15 – 7:25 PM"], ["Delivering to", "55 Bleecker St"], ["Paid", $(total(t)) + " · Visa"]].map(([a, b]) => <div key={a}><div className="text-xs2 mut">{a}</div><div className="font-b">{b}</div></div>)}
          </div>
          <div className="mt-6"><Steps steps={["Confirmed", "Preparing", "On the way", "Delivered"]} cur={0} /></div>
        </div>
      </div>
      <div className="card mt-4" style={{ background: "var(--t-soft)" }}>
        <div className="card-b flex items-center gap-3"><Sq icon="award" /><div className="flex-1 min-w-0"><b>You earned {Math.round(total(t) * 10)} points</b><div className="text-sm2 mut">6,990 points · 10 away from a free dessert</div></div></div>
      </div>
      <div className="flex items-center gap-3 justify-center mt-6 flex-wrap">
        <GoBtn to="live-order-tracking" kind="primary lg" icon="nav">Track order</GoBtn>
        <Btn kind="lg" icon="download">Download receipt</Btn>
      </div>
    </div>
  </Page>
);
export const LiveTracking = ({ t }) => (
  <Page t={t} title="Track your order" k="d1">
    <div className="sf-2col">
      <div className="card overflow-hidden">
        <MapSvg h={560} pins={[{ x: 120, y: 120, t: t.name, c: t.c.dark }, { x: 210, y: 92, t: "Zara · 6 min", big: 1, c: t.c.pri }, { x: 300, y: 70, t: "You", c: t.c.acc }]} route={[[120, 120], [150, 120], [150, 92], [300, 70]]} />
      </div>
      <div className="flex flex-col gap-4">
        <div className="card"><div className="card-b">
          <div className="text-sm2 mut">Order #SR-10492</div>
          <Td size={36} className="mt-1">Arriving in 6 min</Td>
          <div className="text-sm2 mut">Estimated 7:19 PM</div>
          <div className="mt-4"><Timeline items={[{ t: "Order confirmed", time: "6:41", s: "done" }, { t: "Preparing your food", time: "6:42", s: "done" }, { t: "Picked up by Zara", d: "Pickup code verified", time: "7:02", s: "done" }, { t: "On the way", d: "1.1 km away", s: "now" }, { t: "Delivered" }]} /></div>
        </div></div>
        <div className="card"><div className="card-b flex items-center gap-3">
          <Av name="Zara Ali" className="lg" />
          <div className="flex-1 min-w-0"><div className="font-b">Zara Ali</div><div className="text-sm2 mut flex items-center gap-1"><Stars n={5} size={12} /> 4.9 · e-bike</div></div>
          <Btn kind="icon" icon="msg" aria-label="Message rider" /><Btn kind="icon" icon="call" aria-label="Call rider" />
        </div></div>
        <div className="card"><div className="card-b">
          <div className="font-b text-sm2 mb-2">Delivery PIN</div>
          <div className="flex items-center gap-2">{["4", "8", "2", "1"].map((d, i) => <span key={i} className="card text-center font-b text-[22px]" style={{ width: 52, padding: "8px 0" }}>{d}</span>)}</div>
          <div className="text-xs2 mut mt-2">Share with your rider on arrival</div>
        </div></div>
      </div>
    </div>
  </Page>
);

/* ---------- Dine-in ---------- */
export const DineIn = ({ t }) => (
  <>
    <section className="sf-ph">
      <div className="bgimg"><P t={t} k="hero" style={{ height: "100%" }} /></div>
      <div className="sf-in in2">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1" style={{ minWidth: 240 }}>
            <div className="lbl-up" style={{ color: "var(--t-acc)" }}>Table 12 · {t.name}</div>
            <Td size={44} className="tt mt-2">Order from your table</Td>
            <p className="mt-2" style={{ opacity: 0.85 }}>3 guests joined · session ends in 2h 41m</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <ToastOn className="btn acc lg" toast="Your server is on the way"><Icon name="bell" size={17} /><span>Call server</span></ToastOn>
            <GoBtn to="tip-selection" kind="ghost-l lg" icon="receipt">View bill</GoBtn>
          </div>
        </div>
      </div>
    </section>
    <section className="sf-page">
      <div className="sf-in">
        <div className="sf-2col">
          <div><Cats t={t} /><div className="mt-6"><MenuBlock t={t} items={t.menu.slice(0, 6)} cols="c3m" /></div></div>
          <div className="card sf-side">
            <div className="card-h"><h3>Table order</h3><div className="avs">{["Aisha Khan", "Omar Haddad", "Yuki Tanaka"].map((n) => <Av key={n} name={n} className="sm" />)}</div></div>
            <div className="card-b">
              {[["Aisha", t.menu[0], "Accepted"], ["Omar", t.menu[1], "Preparing"], ["Yuki", t.menu[5], "Served"]].map(([n, m, s]) => (
                <div className="lrow" key={n}><P t={t} k={m.img} /><div className="flex-1 min-w-0"><div className="text-sm2 font-b">{m.n}</div><div className="text-xs2 mut">{n}</div></div><St>{s}</St></div>
              ))}
              <div className="sumrow tot"><span>Table total</span><span>{$(t.menu[0].p + t.menu[1].p + t.menu[5].p)}</span></div>
              <Btn kind="primary btn-block mt-3" icon="send">Send new items to kitchen</Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

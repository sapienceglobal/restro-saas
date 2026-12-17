"use client";
/* Sign-in and checkout flow: auth, checkout steps, dine-in, payment, confirmation, tracking. */
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Alert, Av, Btn, Card, Empty, Field, Icon, MapSvg, Rd, Sq, Srow, St, Stars, Steps, Timeline } from "@/components/ui";
import { Chips, Opts, Seg, ToastOn, useToast } from "@/components/ui/interactive";
import { validateEmail, validatePersonName, validatePhone, validateRequiredText } from "@/lib/validation";
import Go from "../Go";
import { $, Cats, MenuBlock, P, Page, Summary, Td } from "../kit";
import { useOptionalStorefrontCart } from "../StorefrontCartContext";

function useCheckoutNav(t) {
  const params = useParams();
  const router = useRouter();
  const routeTo = (pageId) =>
    params?.tenant
      ? `/site/${params.tenant}/${pageId}`
      : `/storefront/${params?.theme || t.id || "masala"}/${pageId}`;
  return { router, routeTo };
}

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
export function SignIn({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const { router, routeTo } = useCheckoutNav(t);
  const [method, setMethod] = useState(0); // 0 = Phone, 1 = Email
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSendCode = (e) => {
    e.preventDefault();
    setError("");
    if (method === 0) {
      const err = validatePhone(phone, { required: true, label: "Mobile number" });
      if (err) {
        setError(err);
        return;
      }
      cart?.setPendingAuth?.({ method: "phone", target: `+1 ${phone.trim()}` });
      toast?.(`Verification code sent to +1 ${phone.trim()}`);
    } else {
      const err = validateEmail(email, { required: true, label: "Email address" });
      if (err) {
        setError(err);
        return;
      }
      cart?.setPendingAuth?.({ method: "email", target: email.trim() });
      toast?.(`Verification code sent to ${email.trim()}`);
    }
    router.push(routeTo("otp-verification"));
  };

  return (
    <Auth t={t} title="Welcome back" sub="Sign in to earn points and reorder in one tap.">
      <Seg
        options={["Phone", "Email"]}
        value={method}
        onChange={(idx) => {
          setMethod(idx);
          setError("");
        }}
        full
      />
      {error && (
        <div className="err-sum"><Icon name="alert" size={15} /><span>{error}</span></div>
      )}
      <form onSubmit={handleSendCode} className="form" noValidate>
        {method === 0 ? (
          <div className="field">
            <label htmlFor="sf-signin-phone">Mobile number</label>
            <div className="inp-g">
              <span className="pre">+1</span>
              <input
                id="sf-signin-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                enterKeyHint="done"
                required
                className="inp"
                placeholder="(212) 555-0142"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(""); }}
              />
            </div>
          </div>
        ) : (
          <div className="field">
            <label htmlFor="sf-signin-email">Email address</label>
            <input
              id="sf-signin-email"
              name="email"
              type="email"
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="done"
              required
              className="inp"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
            />
          </div>
        )}
        <button type="submit" className="btn primary lg btn-block">Send code</button>
      </form>
      <OrLine />
      <Btn kind="dark lg btn-block" onClick={() => toast?.("Apple Sign-In is enabled on custom restaurant domains.")}>Continue with Apple</Btn>
      <Btn kind="lg btn-block" icon="globe" onClick={() => toast?.("Google Sign-In is enabled on custom restaurant domains.")}>Continue with Google</Btn>
      <p className="text-sm2 text-center mut">New here? <Go to="sign-up">Create an account</Go> · <Go to="guest-checkout">Guest checkout</Go></p>
    </Auth>
  );
}

export function SignUp({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const { router, routeTo } = useCheckoutNav(t);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [birthday, setBirthday] = useState("");
  const [offers, setOffers] = useState(true);
  const [error, setError] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    setError("");
    const err =
      validatePersonName(firstName, "First name") ||
      validatePersonName(lastName, "Last name") ||
      validatePhone(phone, { required: true, label: "Mobile number" }) ||
      validateEmail(email, { required: true, label: "Email" });
    if (err) {
      setError(err);
      return;
    }
    cart?.setPendingAuth?.({
      method: "email",
      target: email.trim(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      phone: `+1 ${phone.trim()}`,
    });
    toast?.("Verification code sent");
    router.push(routeTo("otp-verification"));
  };

  return (
    <Auth t={t} title={`Join ${t.name} Rewards`} sub="Get 200 bonus points on your first order.">
      {error && <div className="err-sum"><Icon name="alert" size={15} /><span>{error}</span></div>}
      <form onSubmit={handleCreate} className="form" noValidate>
        <div className="grid grid-cols-2 gap-4">
          <div className="field">
            <label htmlFor="su-first">First name *</label>
            <input id="su-first" name="given-name" autoComplete="given-name" required className="inp" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="su-last">Last name *</label>
            <input id="su-last" name="family-name" autoComplete="family-name" required className="inp" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="su-phone">Mobile number *</label>
          <div className="inp-g">
            <span className="pre">+1</span>
            <input id="su-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="inp" placeholder="(212) 555-0142" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="su-email">Email *</label>
          <input id="su-email" name="email" type="email" autoComplete="username" spellCheck={false} required className="inp" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <Field label="Birthday (optional)" hint="A treat on us every birthday">
          <input id="su-bday" className="inp" placeholder="MM / DD" value={birthday} onChange={(e) => setBirthday(e.target.value)} />
        </Field>
        <label className="ck"><input type="checkbox" checked={offers} onChange={(e) => setOffers(e.target.checked)} /><span className="text-sm2">Email &amp; push offers (optional)</span></label>
        <button type="submit" className="btn primary lg btn-block">Create account</button>
      </form>
      <p className="text-xs2 mut text-center">Already have an account? <Go to="sign-in" className="underline">Sign in</Go></p>
    </Auth>
  );
}

export function OtpVerification({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const { router, routeTo } = useCheckoutNav(t);
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const inputRefs = useRef([]);

  const pending = cart?.pendingAuth;
  const targetLabel = pending?.target || "your contact";
  const isEmail = pending?.method === "email";

  const handleDigitChange = (idx, raw) => {
    setError("");
    const clean = raw.replace(/\D/g, "");
    if (clean.length > 1) {
      const next = [...digits];
      for (let k = 0; k < 6 && idx + k < 6; k += 1) {
        if (clean[k]) next[idx + k] = clean[k];
      }
      setDigits(next);
      const focusIdx = Math.min(5, idx + clean.length);
      inputRefs.current[focusIdx]?.focus();
      return;
    }
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleVerify = (e) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < 6) {
      setError("Please enter all 6 digits of your verification code.");
      return;
    }
    const fallbackName = pending?.name || (isEmail ? pending.target.split("@")[0] : "Guest");
    cart?.loginCustomer?.({
      token: "preview_session",
      user: {
        name: fallbackName,
        email: isEmail ? pending.target : "",
        phone: !isEmail ? pending?.target : (pending?.phone || ""),
      },
    });
    toast?.(`Signed in as ${fallbackName}`);
    router.push(routeTo(cart?.items?.length > 0 ? "checkout" : "homepage"));
  };

  return (
    <Auth t={t} title="Enter your code" sub={`We sent a 6-digit code to ${targetLabel}`}>
      {error && <div className="err-sum"><Icon name="alert" size={15} /><span>{error}</span></div>}
      <form onSubmit={handleVerify} className="form" noValidate>
        <div className="flex items-center gap-2 justify-center">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              className="inp text-center"
              style={{ flex: 1, minWidth: 0, maxWidth: 50, padding: 0, height: 58, fontSize: 24, fontWeight: 800, borderColor: d ? "var(--t-pri)" : undefined }}
              value={d}
              onChange={(e) => handleDigitChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              maxLength={i === 0 ? 6 : 1}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              aria-label={`Digit ${i + 1}`}
            />
          ))}
        </div>
        <button type="submit" className="btn primary lg btn-block">Verify</button>
      </form>
      <p className="text-xs2 text-center mut">Preview verification: enter any 6 digits to continue.</p>
      <p className="text-sm2 text-center mut">
        <button type="button" className="underline bg-transparent border-0 cursor-pointer mut" onClick={() => toast?.(`New code sent to ${targetLabel}`)}>Resend code</button> ·{" "}
        <Go to="sign-in">{isEmail ? "Change email" : "Change number"}</Go>
      </p>
    </Auth>
  );
}

/* ---------- Checkout steps ---------- */
export function GuestCheckout({ t }) {
  const cart = useOptionalStorefrontCart();
  const { router, routeTo } = useCheckoutNav(t);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [createAcc, setCreateAcc] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!firstName && u.name) {
      const parts = String(u.name).split(/\s+/);
      setFirstName(parts[0] || "");
      if (!lastName && parts.length > 1) setLastName(parts.slice(1).join(" "));
    }
    if (!phone && u.phone) setPhone(u.phone);
    if (!email && u.email) setEmail(u.email);
  }, [cart?.customer]);

  const handleContinue = (e) => {
    e.preventDefault();
    setError("");
    const err =
      validatePersonName(firstName, "First name") ||
      validatePersonName(lastName, "Last name") ||
      validatePhone(phone, { required: true, label: "Mobile number" }) ||
      validateEmail(email, { required: true, label: "Email" });
    if (err) {
      setError(err);
      return;
    }
    router.push(routeTo("delivery-address"));
  };

  return (
    <Checkout t={t} step={0}>
      <form onSubmit={handleContinue} className="flex flex-col gap-4" noValidate>
        <Card title="Contact details">
          <div className="form">
            {error && <div className="err-sum"><Icon name="alert" size={15} /><span>{error}</span></div>}
            <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
              <Field label="First name *"><input className="inp" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} /></Field>
              <Field label="Last name *"><input className="inp" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)} /></Field>
            </div>
            <Field label="Mobile number *" hint="Order updates only">
              <div className="inp-g"><span className="pre">+1</span><input className="inp" type="tel" inputMode="tel" placeholder="(212) 555-0142" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
            </Field>
            <Field label="Email *" hint="Your receipt goes here">
              <input className="inp" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </Field>
            <label className="ck"><input type="checkbox" checked={createAcc} onChange={(e) => setCreateAcc(e.target.checked)} /><span className="text-sm2">Create an account and earn {Math.round((cart?.subtotal || 0) * 10)} points on this order</span></label>
          </div>
        </Card>
        <Card><div className="flex items-center justify-between flex-wrap gap-2"><span className="text-sm2 mut">Have an account? Use saved addresses and rewards.</span><GoBtn to="sign-in" kind="sm">Sign in</GoBtn></div></Card>
        <div className="flex justify-end">
          <button type="submit" className="btn primary lg"><Icon name="arrowR" size={17} /><span>Continue to delivery</span></button>
        </div>
      </form>
    </Checkout>
  );
}

export function DeliveryAddress({ t }) {
  const { router, routeTo } = useCheckoutNav(t);
  const [address, setAddress] = useState("");
  const [apt, setApt] = useState("");
  const [label, setLabel] = useState("Home");
  const [error, setError] = useState("");

  const handleNext = (e) => {
    e.preventDefault();
    const err = validateRequiredText(address, "Delivery address", 5, 220);
    if (err) {
      setError(err);
      return;
    }
    router.push(routeTo("delivery-instructions"));
  };

  return (
    <Checkout t={t} step={1}>
      <form onSubmit={handleNext} className="flex flex-col gap-4" noValidate>
        <Card title="Where should we deliver?">
          <MapSvg h={210} pins={[{ x: 230, y: 100, big: 1, c: t.c.pri, t: "Deliver here" }]} />
          <div className="form mt-4">
            {error && <div className="err-sum"><Icon name="alert" size={15} /><span>{error}</span></div>}
            <Field label="Address *">
              <div className="inp-ic">
                <Icon name="search" size={17} />
                <input className="inp" placeholder="Street address, city, ZIP" value={address} onChange={(e) => { setAddress(e.target.value); setError(""); }} />
              </div>
            </Field>
            <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
              <Field label="Apt / floor"><input className="inp" placeholder="Apt 4B (optional)" value={apt} onChange={(e) => setApt(e.target.value)} /></Field>
              <Field label="Label"><Seg options={["Home", "Work", "Other"]} value={label} onChange={(_, val) => setLabel(val)} /></Field>
            </div>
            <Alert tone="ok" title="You’re in our delivery zone">Delivery fee $3.99 · 30–40 min</Alert>
          </div>
        </Card>
        <div className="flex items-center justify-between">
          <GoBtn to="guest-checkout" kind="ghost" icon="arrowL">Back</GoBtn>
          <button type="submit" className="btn primary lg"><Icon name="arrowR" size={17} /><span>Continue</span></button>
        </div>
      </form>
    </Checkout>
  );
}

export function DeliveryInstructions({ t }) {
  const [note, setNote] = useState("");
  const [buzzer, setBuzzer] = useState("");
  const [contactless, setContactless] = useState(true);

  return (
    <Checkout t={t} step={1}>
      <Card title="Drop-off preference">
        <Opts className="grid grid-cols-2 gap-4 mob:grid-cols-1" active={1}>
          {[["Hand it to me", "user"], ["Leave at door", "home"], ["Meet in lobby", "building"], ["Call on arrival", "call"]].map(([a, i]) => (
            <div key={a} className="flex items-center gap-2.5"><Icon name={i} size={20} /><b className="text-sm2">{a}</b></div>
          ))}
        </Opts>
        <div className="form mt-4">
          <Field label="Note for the rider" hint="120 characters max">
            <textarea className="ta" rows={3} maxLength={120} placeholder="Side door, gate instructions, etc." value={note} onChange={(e) => setNote(e.target.value)} />
          </Field>
          <Field label="Buzzer code"><input className="inp" placeholder="Optional" value={buzzer} onChange={(e) => setBuzzer(e.target.value)} /></Field>
          <Srow title="Contactless delivery" desc="Rider leaves the order and sends a photo">
            <label className="tg"><input type="checkbox" checked={contactless} onChange={(e) => setContactless(e.target.checked)} /><i /></label>
          </Srow>
        </div>
      </Card>
      <BackNext back="delivery-address" next="pickup-scheduling" />
    </Checkout>
  );
}

export function PickupScheduling({ t }) {
  const [selectedDay, setSelectedDay] = useState("Today");
  const [selectedSlot, setSelectedSlot] = useState("6:45");
  const [modeIdx, setModeIdx] = useState(0);

  return (
    <Checkout t={t} step={2}>
      <Card title="When would you like it?">
        <Seg options={["ASAP · 30–40 min", "Schedule for later"]} value={modeIdx} onChange={setModeIdx} full />
        {modeIdx === 1 && (
          <>
            <div className="font-b text-sm2 mt-4 mb-2">Day</div>
            <Chips options={["Today", "Tomorrow", "In 2 days"]} value={[["Today", "Tomorrow", "In 2 days"].indexOf(selectedDay)]} onChange={([idx]) => setSelectedDay(["Today", "Tomorrow", "In 2 days"][idx] || "Today")} />
            <div className="font-b text-sm2 mt-4 mb-2">Time</div>
            <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1">
              {["6:00", "6:15", "6:30", "6:45", "7:00", "7:15", "7:30", "7:45"].map((x, i) => (
                <button
                  type="button"
                  key={x}
                  disabled={i === 5}
                  className={`btn ${selectedSlot === x ? "primary" : ""} ${i === 5 ? "disabled" : ""}`}
                  onClick={() => setSelectedSlot(x)}
                >
                  {x} PM{i === 5 ? " · Full" : ""}
                </button>
              ))}
            </div>
          </>
        )}
      </Card>
      <Alert tone="info" title={modeIdx === 0 ? "Preparing ASAP · 30–40 min" : `Scheduled for ${selectedDay}, ${selectedSlot} PM`}>
        We’ll start cooking right on schedule so it arrives fresh.
      </Alert>
      <BackNext back="delivery-instructions" next="tip-selection" nextLabel="Continue to payment" />
    </Checkout>
  );
}

export function TipSelection({ t }) {
  const cart = useOptionalStorefrontCart();
  const s = cart?.subtotal || 0;
  const [tipIdx, setTipIdx] = useState(1);
  const [noTip, setNoTip] = useState(false);
  const pct = noTip ? 0 : [10, 15, 20, 15][tipIdx] ?? 15;

  return (
    <Checkout t={t} step={3} sumProps={{ tip: !noTip, tipPct: pct }}>
      <Card title="Say thanks to the team">
        <p className="text-sm2 mut mb-4">100% of tips go to the kitchen and your rider.</p>
        <Opts
          className="grid grid-cols-4 gap-4 tab:grid-cols-2"
          optClass="text-center"
          value={noTip ? -1 : tipIdx}
          onChange={(idx) => { setNoTip(false); setTipIdx(idx); }}
        >
          {["10%", "15%", "20%", "Custom"].map((p, i) => (
            <div key={p}>
              <div className="text-[18px] font-b">{p}</div>
              <div className="text-xs2 mut">{i < 3 ? $(s * [0.1, 0.15, 0.2][i]) : "Any amount"}</div>
            </div>
          ))}
        </Opts>
        <div className="mt-3">
          <label className="ck"><input type="checkbox" checked={noTip} onChange={(e) => setNoTip(e.target.checked)} /><span className="text-sm2">No tip this time</span></label>
        </div>
      </Card>
      <BackNext back="pickup-scheduling" next="payment-selection" nextLabel="Continue to payment" />
    </Checkout>
  );
}

export function PaymentSelection({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const { router, routeTo } = useCheckoutNav(t);
  const [payIdx, setPayIdx] = useState(0);

  const handlePayNow = () => {
    const order = {
      orderNumber: `SR-${String(Date.now()).slice(-5)}`,
      customerName: cart?.customer?.user?.name || "Guest",
      orderType: cart?.orderType || "delivery",
      items: cart?.items || [],
      total: +((cart?.subtotal || 0) + (cart?.orderType === "pickup" ? 0 : 3.99)).toFixed(2),
      status: "confirmed",
    };
    cart?.saveLastOrder?.(order);
    cart?.clearCart?.();
    toast?.("Order confirmed!");
    router.push(routeTo("order-confirmation"));
  };

  return (
    <Checkout t={t} step={3} sumProps={{ tip: 1 }}>
      <Card title="Payment method">
        <Opts value={payIdx} onChange={setPayIdx}>
          {[["card", "Credit / Debit Card", "Secured via Stripe"], ["phone", "Apple Pay", ""], ["globe", "Google Pay", ""], ["wallet", `${t.name} wallet`, ""], ["dollar", "Pay with Cash on Delivery / Pickup", ""]].map(([i, a, d]) => (
            <div key={a} className="flex items-center gap-3"><Sq icon={i} tone="n" /><div><div className="font-b text-sm2">{a}</div>{d && <div className="text-xs2 mut">{d}</div>}</div></div>
          ))}
        </Opts>
        <div className="text-xs2 mut mt-3"><Icon name="lock" size={12} /> Card details are tokenized securely at checkout.</div>
      </Card>
      <div className="flex items-center justify-between">
        <GoBtn to="tip-selection" kind="ghost" icon="arrowL">Back</GoBtn>
        <button type="button" onClick={handlePayNow} className="btn primary lg"><Icon name="lock" size={17} /><span>Pay &amp; place order</span></button>
      </div>
    </Checkout>
  );
}

export function CheckoutReview({ t }) {
  const cart = useOptionalStorefrontCart();
  const { router, routeTo } = useCheckoutNav(t);

  const placeOrder = () => {
    const order = {
      orderNumber: `SR-${String(Date.now()).slice(-5)}`,
      customerName: cart?.customer?.user?.name || "Guest",
      orderType: cart?.orderType || "delivery",
      items: cart?.items || [],
      total: +((cart?.subtotal || 0) + (cart?.orderType === "pickup" ? 0 : 3.99)).toFixed(2),
      status: "confirmed",
    };
    cart?.saveLastOrder?.(order);
    cart?.clearCart?.();
    router.push(routeTo("order-confirmation"));
  };

  return (
    <Page t={t} title="Review & place order" k="d2">
      <div className="sf-2col">
        <div className="flex flex-col gap-3">
          {[
            ["user", "Contact", cart?.customer?.user?.name || "Guest contact", "guest-checkout"],
            ["pin", "Delivery", cart?.orderType === "pickup" ? "Store pickup" : "Delivery address", "delivery-address"],
            ["clock", "Time", "ASAP · 30–40 min", "pickup-scheduling"],
            ["heart", "Tip", "15% tip", "tip-selection"],
            ["card", "Payment", "Select payment method", "payment-selection"],
          ].map(([i, a, d, g]) => (
            <div className="card" key={a}><div className="card-b flex items-center gap-3"><Sq icon={i} /><div className="flex-1 min-w-0"><div className="text-xs2 mut">{a}</div><div className="font-b text-sm2">{d}</div></div><GoBtn to={g} kind="sm ghost">Change</GoBtn></div></div>
          ))}
        </div>
        <Summary t={t} tip cta={<button type="button" onClick={placeOrder} className="btn primary lg btn-block"><Icon name="lock" size={17} /><span>Place order</span></button>} />
      </div>
    </Page>
  );
}

export function PaymentResult({ t }) {
  return (
    <Page t={t}>
      <div className="card" style={{ maxWidth: 520, margin: "0 auto" }}>
        <div className="card-b text-center" style={{ padding: 40 }}>
          <Empty icon="xc" title="Payment declined" text="Your bank declined the charge. You haven’t been charged and your order hasn’t been placed." tone="bad" style={{ padding: 0 }}>
            <div className="flex flex-col gap-2">
              <GoBtn to="payment-selection" kind="primary lg btn-block" icon="card">Try another card</GoBtn>
              <GoBtn to="order-confirmation" kind="lg btn-block" icon="refresh">Retry payment</GoBtn>
            </div>
          </Empty>
        </div>
      </div>
    </Page>
  );
}

export function OrderConfirmation({ t }) {
  const cart = useOptionalStorefrontCart();
  const order = cart?.lastOrder;
  const orderNum = order?.orderNumber || "SR-CONFIRMED";
  const orderTotal = order?.total != null ? $(order.total) : "$0.00";

  return (
    <Page t={t}>
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <div className="card overflow-hidden">
          <P t={t} k="hero" style={{ height: 220 }} />
          <div className="card-b text-center" style={{ padding: 32 }}>
            <div className="sq" style={{ width: 80, height: 80, borderRadius: "50%", margin: "-72px auto 0", background: "var(--ok)", color: "#fff", border: "6px solid var(--t-surface)" }}><Icon name="check" size={38} /></div>
            <Td size={40} className="mt-4">Order confirmed!</Td>
            <p className="mut mt-2">Thanks {order?.customerName || "friend"} — {t.name} received order <b>#{orderNum}</b>.</p>
            <div className="grid grid-cols-3 gap-4 mt-6 mob:grid-cols-1">
              {[["Status", "Confirmed"], ["Mode", order?.orderType === "pickup" ? "Store pickup" : "Delivery"], ["Paid", orderTotal]].map(([a, b]) => <div key={a}><div className="text-xs2 mut">{a}</div><div className="font-b capitalize">{b}</div></div>)}
            </div>
            <div className="mt-6"><Steps steps={["Confirmed", "Preparing", "On the way", "Delivered"]} cur={0} /></div>
          </div>
        </div>
        <div className="flex items-center gap-3 justify-center mt-6 flex-wrap">
          <GoBtn to="live-order-tracking" kind="primary lg" icon="nav">Track order</GoBtn>
          <GoBtn to="menu-landing" kind="lg" icon="book">Order more</GoBtn>
        </div>
      </div>
    </Page>
  );
}

export function LiveTracking({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const order = cart?.lastOrder;

  return (
    <Page t={t} title="Track your order" k="d1">
      <div className="sf-2col">
        <div className="card overflow-hidden">
          <MapSvg h={560} pins={[{ x: 120, y: 120, t: t.name, c: t.c.dark }, { x: 210, y: 92, t: "Courier · en route", big: 1, c: t.c.pri }, { x: 300, y: 70, t: "You", c: t.c.acc }]} route={[[120, 120], [150, 120], [150, 92], [300, 70]]} />
        </div>
        <div className="flex flex-col gap-4">
          <div className="card"><div className="card-b">
            <div className="text-sm2 mut">Order #{order?.orderNumber || "LIVE"}</div>
            <Td size={36} className="mt-1">Preparing your order</Td>
            <div className="text-sm2 mut">Estimated 25–35 min</div>
            <div className="mt-4"><Timeline items={[{ t: "Order confirmed", s: "done" }, { t: "Kitchen preparing your food", s: "now" }, { t: "Out for delivery" }, { t: "Delivered" }]} /></div>
          </div></div>
          <div className="card"><div className="card-b flex items-center gap-3">
            <Av name={t.name} className="lg" />
            <div className="flex-1 min-w-0"><div className="font-b">{t.name} Support</div><div className="text-sm2 mut flex items-center gap-1"><Stars n={5} size={12} /> Live kitchen status</div></div>
            <Btn kind="icon" icon="msg" aria-label="Message kitchen" onClick={() => toast?.("Kitchen notified")} />
            {t.phone && <a href={`tel:${t.phone}`} className="btn icon" aria-label="Call restaurant"><Icon name="call" size={16} /></a>}
          </div></div>
        </div>
      </div>
    </Page>
  );
}

/* ---------- Dine-in ---------- */
export function DineIn({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const [selectedCat, setSelectedCat] = useState("ALL");

  const filteredItems = useMemo(() => {
    if (selectedCat === "ALL") return t.menu || [];
    return (t.menu || []).filter((m) => m.cat === selectedCat);
  }, [t.menu, selectedCat]);

  const tableItems = cart?.items || [];
  const tableTotal = cart?.subtotal || 0;

  return (
    <>
      <section className="sf-ph">
        <div className="bgimg"><P t={t} k="hero" style={{ height: "100%" }} /></div>
        <div className="sf-in in2">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex-1" style={{ minWidth: 240 }}>
              <div className="lbl-up" style={{ color: "var(--t-acc)" }}>Table {cart?.tableNumber || "12"} · {t.name}</div>
              <Td size={44} className="tt mt-2">Order from your table</Td>
              <p className="mt-2" style={{ opacity: 0.85 }}>Tap dishes below to add to your table order</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <ToastOn className="btn acc lg" toast="Your server is on the way"><Icon name="bell" size={17} /><span>Call server</span></ToastOn>
              <GoBtn to="cart" kind="ghost-l lg" icon="receipt">View bill</GoBtn>
            </div>
          </div>
        </div>
      </section>
      <section className="sf-page">
        <div className="sf-in">
          <div className="sf-2col">
            <div>
              <Cats t={t} showAll selectedCat={selectedCat} onSelect={setSelectedCat} />
              <div className="mt-6"><MenuBlock t={t} items={filteredItems} cols="c3m" /></div>
            </div>
            <div className="card sf-side">
              <div className="card-h"><h3>Table order</h3><span className="text-xs2 mut">{tableItems.length} items</span></div>
              <div className="card-b">
                {tableItems.length === 0 ? (
                  <div className="text-sm2 mut py-4 text-center">No items sent yet — click + Add on any dish.</div>
                ) : (
                  tableItems.map((m) => (
                    <div className="lrow" key={m.lineKey || m.n}>
                      <P t={t} k={m.img} />
                      <div className="flex-1 min-w-0"><div className="text-sm2 font-b">{m.n}</div><div className="text-xs2 mut">×{m.qty}</div></div>
                      <St>In cart</St>
                    </div>
                  ))
                )}
                <div className="sumrow tot"><span>Table total</span><span>{$(tableTotal)}</span></div>
                <Go as="button" to="cart" className="btn primary btn-block mt-3">
                  <Icon name="send" size={16} /><span>Send items to kitchen</span>
                </Go>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

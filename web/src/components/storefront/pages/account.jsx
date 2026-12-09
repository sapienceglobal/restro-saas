/* Account pages: orders, reorder, favourites, rewards, profile, help. */
import { Alert, Av, Badge, Btn, Card, Ck, Field, Icon, Inp, InpIcon, Prog, Sq, Srow, St, Tabs, Ta, Tg, Timeline } from "@/components/ui";
import { Chips, Opts, ToastOn } from "@/components/ui/interactive";
import Go from "../Go";
import { $, lines, MenuBlock, num, P, Page, Summary, Td } from "../kit";

const GoBtn = ({ to, kind, icon, children }) => (
  <Go as="button" to={to} className={`btn ${kind}`}>{icon && <Icon name={icon} size={kind.includes("sm") ? 15 : 17} />}<span>{children}</span></Go>
);

export const OrderHistory = ({ t }) => (
  <Page t={t} title="Your orders" sub="Track, reorder or get help with past orders" k="d4">
    <Tabs options={["All", "Delivery", "Pickup", "Dine-in"]} />
    <div className="flex flex-col gap-3 mt-4">
      {t.menu.slice(0, 6).map((m, i) => (
        <Go as="div" to="order-details" className="card hov" key={m.n}>
          <div className="card-b flex items-center gap-4 flex-wrap">
            <P t={t} k={m.img} style={{ width: 76, height: 76, borderRadius: "var(--t-rs)" }} />
            <div className="flex-1" style={{ minWidth: 180 }}>
              <div className="flex items-center gap-2"><b>{m.n} + {i + 1} more</b><St>{i === 0 ? "Out for delivery" : i === 4 ? "Cancelled" : "Delivered"}</St></div>
              <div className="text-sm2 mut">#SR-{10492 - i * 3} · {["Today", "Nov 16", "Nov 12", "Nov 8", "Oct 30", "Oct 21"][i]} · {["Delivery", "Pickup", "Delivery", "Dine-in", "Delivery", "Pickup"][i]}</div>
            </div>
            <b className="tnum">{$(m.p * 2 + 12.4)}</b>
            <GoBtn to="reorder" kind="sm" icon="refresh">Reorder</GoBtn>
          </div>
        </Go>
      ))}
    </div>
  </Page>
);

export const OrderDetails = ({ t }) => (
  <Page t={t} title="Order #SR-10486" sub="Delivered Nov 16" k="d5" back="order-history">
    <div className="sf-2col">
      <div className="flex flex-col gap-4">
        <Card title="Items">
          {lines(t).map(([m, q]) => <div className="lrow" key={m.n}><P t={t} k={m.img} /><div className="flex-1 min-w-0"><div className="font-b">{q} × {m.n}</div><div className="text-sm2 mut">Regular</div></div><b>{$(m.p * q)}</b></div>)}
        </Card>
        <Card title="Timeline"><Timeline items={[{ t: "Delivered", d: "Left at door · photo", time: "7:24 PM", s: "done" }, { t: "Picked up", time: "7:02 PM", s: "done" }, { t: "Order placed", time: "6:41 PM", s: "done" }]} /></Card>
      </div>
      <div className="flex flex-col gap-4">
        <Summary t={t} tip />
        <GoBtn to="reorder" kind="primary lg btn-block" icon="refresh">Reorder</GoBtn>
        <GoBtn to="help-feedback" kind="lg btn-block" icon="life">Report a problem</GoBtn>
      </div>
    </div>
  </Page>
);

export const Reorder = ({ t }) => (
  <Page t={t} title="Order it again" sub="From Nov 16" k="d6" back="order-history">
    <div style={{ maxWidth: 720 }}>
      <Alert tone="warn" title="A few things changed since your last order">Review before adding to your cart.</Alert>
      <div className="card mt-4"><div className="card-b">
        {[[t.menu[0], `Now ${$(t.menu[0].p)} (was ${$(t.menu[0].p - 0.5)})`, "warn"], [t.menu[1], "Available", "ok"], [t.menu[4], "Sold out today", "bad"], [t.menu[5], "Available", "ok"]].map(([m, msg, x]) => (
          <div className="lrow" key={m.n} style={x === "bad" ? { opacity: 0.55 } : undefined}>
            <P t={t} k={m.img} style={{ width: 64, height: 64 }} />
            <div className="flex-1 min-w-0"><div className="font-b">{m.n}</div><div className={`text-sm2 ${x}-t`}>{msg}</div></div>
            {x === "bad" ? <Btn kind="sm">Swap</Btn> : <Ck on />}
          </div>
        ))}
      </div></div>
      <div className="flex items-center justify-between mt-4 flex-wrap gap-2"><span className="mut">3 of 4 items</span><GoBtn to="cart" kind="primary lg" icon="cart">Add 3 items to cart</GoBtn></div>
    </div>
  </Page>
);

export const Favorites = ({ t }) => (
  <Page t={t} title="Your favourites" sub="5 saved dishes" k="d7"><MenuBlock t={t} items={t.menu.slice(0, 5)} /></Page>
);

export const Rewards = ({ t }) => (
  <Page t={t} title="Rewards & wallet" sub="Earn 10 points per $1 · redeem for free dishes" k="d8">
    <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
      <div className="card relative overflow-hidden" style={{ background: "var(--t-pri)", color: "var(--t-pri-ink)", border: 0 }}>
        <div className="card-b" style={{ padding: 28 }}>
          <div className="flex items-center justify-between"><b>{t.name} Rewards</b><span className="badge nd" style={{ background: "var(--t-acc)", color: "var(--t-acc-ink)" }}>Gold</span></div>
          <Td size={64} className="mt-5">6,990</Td>
          <div style={{ opacity: 0.85 }}>points · worth $69.90</div>
          <Prog pct={82} className="mt-4" style={{ background: "rgba(255,255,255,.25)" }} barStyle={{ background: "var(--t-acc)" }} />
          <div className="text-sm2 mt-2" style={{ opacity: 0.85 }}>1,010 pts to keep Gold through 2027</div>
        </div>
      </div>
      <div className="card"><div className="card-b" style={{ padding: 28 }}>
        <div className="flex items-center justify-between"><b>Wallet balance</b><Btn kind="sm primary" icon="plus">Top up</Btn></div>
        <Td size={56} className="mt-4">$18.40</Td>
        <div className="text-sm2 mut">Gift cards &amp; refunds</div>
        <div className="dvd" />
        <InpIcon icon="gift" placeholder="Redeem a gift card code" />
      </div></div>
    </div>
    <Td size={30} className="mt-8 mb-4">Redeem points</Td>
    <div className="mgrid">
      {t.menu.slice(4, 8).map((m, i) => (
        <div className="mk" key={m.n}>
          <P t={t} k={m.img} />
          <div className="bd"><div className="nm">Free {m.n}</div><div className="ft"><span className="pr">{num([800, 600, 1000, 1500][i])} pts</span><ToastOn className="btn sm primary" toast="Reward added to cart"><span>Redeem</span></ToastOn></div></div>
        </div>
      ))}
    </div>
    <Td size={30} className="mt-8 mb-4">History</Td>
    <div className="card"><div className="card-b">
      {[["Order #SR-10492", "+570", "Today"], ["Redeemed: free dessert", "−800", "Nov 10"], ["Birthday bonus", "+500", "Oct 2"]].map(([a, b, c]) => (
        <div className="li" key={a}><div className="flex-1 min-w-0"><div className="t">{a}</div><div className="s">{c}</div></div><b className={b[0] === "+" ? "ok-t" : ""}>{b}</b></div>
      ))}
    </div></div>
  </Page>
);

export const Profile = ({ t }) => (
  <Page t={t} title="Your account" k="d3">
    <div className="grid gap-6 grid-cols-[260px_minmax(0,1fr)] mob:grid-cols-1">
      <div className="card"><div className="card-b">
        {["Profile", "Addresses", "Payment methods", "Notifications", "Privacy & data"].map((x, i) => <div key={x} className={`sdr-i ${i ? "" : "on"}`}><Icon name={["user", "pin", "card", "bell", "shield"][i]} size={16} />{x}</div>)}
        <div className="dvd" />
        <div className="sdr-i"><Icon name="logout" size={16} />Sign out</div>
      </div></div>
      <div className="flex flex-col gap-4">
        <Card title="Profile" actions={<Btn kind="sm primary">Save</Btn>}>
          <div className="flex items-center gap-4 mb-4"><Av name="Aisha Khan" className="xl" /><div><Btn kind="sm">Change photo</Btn></div></div>
          <div className="form">
            <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="First name"><Inp value="Aisha" /></Field><Field label="Last name"><Inp value="Khan" /></Field></div>
            <div className="grid grid-cols-2 gap-4 mob:grid-cols-1"><Field label="Mobile"><Inp value="+1 212 555 0142" /></Field><Field label="Email"><Inp value="aisha.k@example.com" /></Field></div>
            <Field label="Dietary preferences"><Chips options={["Vegetarian", "No nuts", "Halal", "Gluten-free"]} active={[1]} multi /></Field>
          </div>
        </Card>
        <Card title="Addresses" actions={<Btn kind="sm" icon="plus">Add</Btn>}>
          {[["Home", "55 Bleecker St, Apt 4B", 1], ["Work", "500 7th Ave, Floor 12", 0]].map(([a, b, d]) => (
            <div className="srow" key={a}>
              <Sq icon={a === "Home" ? "home" : "brief"} tone="n" />
              <div className="flex-1 min-w-0"><div className="t">{a} {d ? <Badge tone="pri" className="nd">Default</Badge> : null}</div><div className="d">{b}</div></div>
              <Btn kind="sm ghost icon" icon="edit" aria-label={`Edit ${a} address`} />
            </div>
          ))}
        </Card>
        <Card title="Privacy & data">
          <Srow title="Marketing emails"><Tg on /></Srow>
          <Srow title="SMS offers"><Tg /></Srow>
          <div className="flex items-center gap-2 mt-3 flex-wrap"><Btn kind="sm" icon="download">Download my data</Btn><Btn kind="sm danger" icon="trash">Delete account</Btn></div>
        </Card>
      </div>
    </div>
  </Page>
);

export const Help = ({ t }) => (
  <Page t={t} title="Help & feedback" k="d6">
    <div className="sf-2col even">
      <div className="flex flex-col gap-4">
        <Card title="How was order #SR-10486?">
          <div className="flex items-center gap-2 justify-center">
            {["😞", "😕", "😐", "🙂", "😍"].map((e, i) => <button type="button" key={e} className="btn ghost" style={{ height: 56, width: 56, fontSize: 28, background: i === 4 ? "var(--t-soft)" : undefined }} aria-label={`Rating ${i + 1} of 5`}>{e}</button>)}
          </div>
          <div className="mt-4"><Chips options={["Tasty", "Arrived hot", "Well packed", "Friendly rider", "Good value"]} active={[0, 1, 2]} multi /></div>
          <div className="mt-3"><Ta placeholder="Tell us more (optional)" rows={3} /></div>
          <div className="mt-3"><ToastOn className="btn primary btn-block" toast="Thanks for the feedback!"><span>Send feedback</span></ToastOn></div>
        </Card>
        <Card title="Problem with an order?">
          <Opts className="grid grid-cols-2 gap-4 mob:grid-cols-1">{["Missing item", "Wrong item", "Quality issue", "Late delivery"].map((x) => <span key={x} className="text-sm2 font-b">{x}</span>)}</Opts>
          <div className="mt-3"><ToastOn className="btn btn-block" toast="Request sent · reply within 1 hour"><Icon name="undo" size={17} /><span>Request a refund</span></ToastOn></div>
        </Card>
      </div>
      <div className="flex flex-col gap-4">
        <Card title="FAQ">
          {["Can I change my delivery address?", "Can I cancel my order?", "How do points work?", "Do you cater events?"].map((q, i) => (
            <details className="srow" style={{ display: "block" }} open={i === 0} key={q}>
              <summary className="t cursor-pointer">{q}</summary>
              <p className="text-sm2 mut mt-2">You can make changes until the kitchen accepts your order. After that, call the restaurant directly.</p>
            </details>
          ))}
        </Card>
        <Card title="Contact us">
          <div className="flex flex-col gap-2">
            <Btn kind="btn-block" icon="call">Call {t.phone}</Btn>
            <Btn kind="btn-block" icon="msg">Chat with us</Btn>
            <Btn kind="btn-block" icon="mail">Email the restaurant</Btn>
          </div>
        </Card>
      </div>
    </div>
  </Page>
);

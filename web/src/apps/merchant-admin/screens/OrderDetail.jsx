/* Merchant Admin · Order detail
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OrderDetail() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Orders
            <Icon name="chevR" size={12} />
            #SR-10492
          </div>
          <h1>Order #SR-10492</h1>
          <div className="sub">Placed today at 12:41 PM via Website · Delivery</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="printer" size={17} />
            <span>Print</span>
          </button>
          <Act as="button" go="/merchant-admin/cancellation-refund" className="btn">
            <Icon name="undo" size={17} />
            <span>Refund</span>
          </Act>
          <button className="btn danger"><span>Reject</span></button>
          <Act as="button" toast="Order accepted" className="btn primary">
            <Icon name="check" size={17} />
            <span>Accept order</span>
          </Act>
        </div>
      </div>
      <div className="mb-4">
        <div className="steps">
          <span className="step done">
            <i><Icon name="check" size={13} /></i>
            <span className="hide-m">Placed</span>
          </span>
          <span className="step-sep done" />
          <span className="step now">
            <i>2</i>
            <span className="hide-m">Accepted</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>3</i>
            <span className="hide-m">Preparing</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>4</i>
            <span className="hide-m">Ready</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>5</i>
            <span className="hide-m">On the way</span>
          </span>
          <span className="step-sep" />
          <span className="step">
            <i>6</i>
            <span className="hide-m">Delivered</span>
          </span>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h">
              <div><h3>Items</h3></div>
              <div className="flex items-center gap-2"><span className="badge ok">Paid · Visa •• 4242</span></div>
            </div>
            <div className="card-b">
              <div className="mrow">
                <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "28px" }}>
                  <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                </div>
                <div className="f1 flex-1 min-w-0">
                  <div className="b font-b">2 × Smash Burger Deluxe</div>
                  <div className="sm text-sm2 m text-ink-3">Double · Extra cheese, Bacon</div>
                </div>
                <b className="tnum">$32.00</b>
              </div>
              <div className="mrow">
                <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "28px" }}>
                  <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
                </div>
                <div className="f1 flex-1 min-w-0">
                  <div className="b font-b">1 × Loaded Truffle Fries</div>
                  <div className="sm text-sm2 m text-ink-3">Regular</div>
                </div>
                <b className="tnum">$7.00</b>
              </div>
              <div className="mrow">
                <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "28px" }}>
                  <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
                </div>
                <div className="f1 flex-1 min-w-0">
                  <div className="b font-b">2 × Fresh Mint Lemonade</div>
                  <div className="sm text-sm2 m text-ink-3">Less sugar</div>
                </div>
                <b className="tnum">$9.00</b>
              </div>
              <div className="mt-3" style={{ maxWidth: "340px", marginLeft: "auto" }}>
                <div className="sumrow">
                  <span className="text-ink-2">Subtotal</span>
                  <span className="tnum">$48.00</span>
                </div>
                <div className="sumrow">
                  <span className="text-ink-2">Delivery fee</span>
                  <span className="tnum">$3.99</span>
                </div>
                <div className="sumrow">
                  <span className="text-ink-2">Service fee</span>
                  <span className="tnum">$1.50</span>
                </div>
                <div className="sumrow">
                  <span className="text-ink-2">Tax (8.625%)</span>
                  <span className="tnum">$4.14</span>
                </div>
                <div className="sumrow">
                  <span className="text-ink-2">Tip</span>
                  <span className="tnum">$6.00</span>
                </div>
                <div className="sumrow">
                  <span className="text-ink-2">Promo SAVE10</span>
                  <span className="tnum">-$4.80</span>
                </div>
                <div className="sumrow tot">
                  <span>Total paid</span>
                  <span>$58.83</span>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Customer note</h3></div></div>
            <div className="card-b">
              <div className="alert warn">
                <Icon name="msg" size={18} />
                <div className="f1 flex-1 min-w-0"><b>“Please ring the side door, baby sleeping 🙏”</b></div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h">
              <div><h3>Customer</h3></div>
              <div className="flex items-center gap-2">
                <button className="btn sm ghost icon"><Icon name="call" size={15} /></button>
              </div>
            </div>
            <div className="card-b">
              <div className="cell">
                <span className="av lg" style={{ background: "#0E8F8A" }}>AK</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Aisha Khan</div>
                  <div className="s trunc">14 orders · Gold member</div>
                </div>
              </div>
              <div className="dvd" />
              <dl className="kv">
                <dt>Phone</dt>
                <dd>+1 415 555 0142</dd>
                <dt>Email</dt>
                <dd>aisha.k@example.com</dd>
                <dt>Address</dt>
                <dd>55 Valencia St, Apt 4B, San Francisco</dd>
              </dl>
            </div>
          </div>
          <div className="card">
            <div className="card-h">
              <div><h3>Delivery</h3></div>
              <div className="flex items-center gap-2">
                <Act as="button" go="/merchant-admin/delivery-dispatch" className="btn sm"><span>Assign</span></Act>
              </div>
            </div>
            <div className="card-b">
              <div className="map" style={{ height: "170px" }}>
                <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="260" fill="#E8EDE6" />
                  <path d="M0 190 C80 170 120 230 210 205 S330 160 400 175 V260 H0z" fill="#CFE3EE" />
                  <rect x="250" y="20" width="90" height="60" rx="8" fill="#D6E8CF" />
                  <rect x="40" y="40" width="60" height="40" rx="6" fill="#D6E8CF" />
                  <g stroke="#fff" strokeLinecap="round">
                    <path d="M-10 120 H410" strokeWidth="10" />
                    <path d="M150 -10 V270" strokeWidth="10" />
                    <path d="M-10 60 L410 100" strokeWidth="6" />
                    <path d="M300 -10 L260 270" strokeWidth="6" />
                    <path d="M60 -10 L90 270" strokeWidth="4" />
                    <path d="M-10 160 H230" strokeWidth="4" />
                    <path d="M200 20 H380" strokeWidth="4" />
                  </g>
                  <g stroke="#F3D98B" strokeLinecap="round"><path d="M-10 120 H410" strokeWidth="3" /></g>
                  <polyline points="120,120 150,120 150,90 300,70" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
                  <polyline points="120,120 150,120 150,90 300,70" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
                  <g transform="translate(120,120)">
                    <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                    <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-26" y="-12" width="52" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Store</text>
                    </g>
                  </g>
                  <g transform="translate(300,70)">
                    <circle r="11" style={{ fill: "#D9573B", opacity: ".18" }} />
                    <circle r="6" style={{ fill: "#D9573B" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Customer</text>
                    </g>
                  </g>
                </svg>
              </div>
              <div className="mt-3">
                <dl className="kv">
                  <dt>Rider</dt>
                  <dd>Unassigned</dd>
                  <dt>Distance</dt>
                  <dd>2.4 km</dd>
                  <dt>ETA</dt>
                  <dd>38 min</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h">
              <div><h3>Payment</h3></div>
              <div className="flex items-center gap-2">
                <Act as="button" go="/merchant-admin/order-timeline" className="btn sm ghost">
                  <Icon name="activity" size={15} />
                  <span>Timeline</span>
                </Act>
              </div>
            </div>
            <div className="card-b">
              <dl className="kv">
                <dt>Method</dt>
                <dd>Visa •• 4242</dd>
                <dt>Status</dt>
                <dd><span className="badge ok">Succeeded</span></dd>
                <dt>Provider ref</dt>
                <dd><span className="font-[family-name:var(--mono)] text-sm2">pi_3Q8x…7Kd</span></dd>
                <dt>Idempotency</dt>
                <dd><span className="font-[family-name:var(--mono)] text-sm2">ord_10492_a1</span></dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

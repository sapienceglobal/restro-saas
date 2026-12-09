/* Customer app · Checkout
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Checkout() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap">
          <div className="ps-sb">
            <span>9:41</span>
            <span className="r">
              <Icon name="signal" size={16} />
              <Icon name="wifi" size={16} />
              <Icon name="battery" size={22} />
            </span>
          </div>
          <div className="cx-h">
            <Act as="button" go="/customer-app/cart" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Checkout</div>
          </div>
          <div className="ps-b">
            <div className="cx-card" style={{ overflow: "hidden", padding: "0" }}>
              <div className="map" style={{ height: "110px" }}>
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
                  <polyline points="160,110 210,110 210,70 260,70" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
                  <polyline points="160,110 210,110 210,70 260,70" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
                  <g transform="translate(160,110)">
                    <circle r="11" style={{ fill: "#1B0D0A", opacity: ".18" }} />
                    <circle r="6" style={{ fill: "#1B0D0A" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Masala</text>
                    </g>
                  </g>
                  <g transform="translate(260,70)">
                    <circle r="16" style={{ fill: "#7A1420", opacity: ".18" }} />
                    <circle r="8" style={{ fill: "#7A1420" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-22.4" y="-12" width="44.8" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Home</text>
                    </g>
                  </g>
                </svg>
              </div>
              <div style={{ padding: "4px 14px" }}>
                <Act as="div" go="/customer-app/addresses" className="cx-li">
                  <span className="cx-t t-orange"><Icon name="pin" size={20} /></span>
                  <div className="tx2">
                    <b>Home · 55 Bleecker St, Apt 4B</b>
                    <small>Leave at door · Ring side bell</small>
                  </div>
                  <Icon name="chevR" size={16} />
                </Act>
                <Act as="div" go="/customer-app/delivery-pickup-selector" className="cx-li">
                  <span className="cx-t t-blue"><Icon name="clock" size={20} /></span>
                  <div className="tx2">
                    <b>Delivery in 30–35 min</b>
                    <small>Standard · change to schedule</small>
                  </div>
                  <Icon name="chevR" size={16} />
                </Act>
              </div>
            </div>
            <div className="cx-sec"><h3>Payment</h3></div>
            <div className="cx-card">
              <Act as="div" go="/customer-app/payment" className="cx-li">
                <span className="cx-t t-yellow"><Icon name="phone" size={20} /></span>
                <div className="tx2">
                  <b>Apple Pay</b>
                  <small>Default payment method</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
            </div>
            <div className="cx-sec"><h3>Tip your rider</h3></div>
            <div className="grid gap-4 grid-cols-4" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "8px" }}>
              <button className="btn" style={{ borderRadius: "14px", height: "46px" }}>$2</button>
              <button className="btn primary" style={{ borderRadius: "14px", height: "46px" }}>$3</button>
              <button className="btn" style={{ borderRadius: "14px", height: "46px" }}>$5</button>
              <button className="btn" style={{ borderRadius: "14px", height: "46px" }}>Other</button>
            </div>
            <div className="alert warn sm text-sm2 mt-4">
              <Icon name="alert" size={16} />
              <span>Hyderabadi Dum Biryani price updated to $18.50</span>
            </div>
            <div className="mt-3">
              <div className="cx-card p cx-bill">
                <div className="b font-b mb-2">Bill details</div>
                <div className="sumrow">
                  <span className="mut">Item total</span>
                  <span>$34.45</span>
                </div>
                <div className="sumrow">
                  <span className="mut">Delivery fee</span>
                  <span>$3.99</span>
                </div>
                <div className="sumrow">
                  <span className="mut">{"Taxes & charges"}</span>
                  <span>$3.06</span>
                </div>
                <div className="sumrow">
                  <span className="mut">Rider tip</span>
                  <span>$5.17</span>
                </div>
                <div className="sumrow">
                  <span className="mut">Coupon NAMASTE25</span>
                  <span className="ok-t b font-b">-$3.45</span>
                </div>
                <div className="sumrow tot">
                  <span>To pay</span>
                  <span>$43.22</span>
                </div>
                <div className="alert ok sm text-sm2 mt-3" style={{ padding: "8px 12px" }}>
                  <Icon name="gift" size={15} />
                  <span>
                    {"You save "}
                    <b style={{ display: "inline" }}>$3.45</b>
                    {" on this order"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="ap-total">
            <div>
              <div className="xs text-xs2" style={{ opacity: ".75" }}>4 items · Total</div>
              <div style={{ fontSize: "24px", fontWeight: "900" }}>$43.22</div>
            </div>
            <span style={{ width: "1px", height: "36px", background: "rgba(255,255,255,.25)" }} />
            <Act as="button" go="/customer-app/payment" className="btn primary lg f1 flex-1 min-w-0">
              Place order
              <Icon name="arrowR" size={17} />
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

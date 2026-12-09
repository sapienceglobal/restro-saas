/* Customer app · Offers
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Offers() {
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
            <Act as="button" go="/customer-app/home" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">{"Offers & deals"}</div>
            <Act as="button" go="/customer-app/cart" className="cx-ib" aria-label="Cart">
              <Icon name="cart" size={19} />
              <span className="pill-count">3</span>
            </Act>
          </div>
          <div className="ps-b">
            <div className="ap-input">
              <span className="sq2"><Icon name="percent" size={20} /></span>
              <input className="inp" style={{ border: "0", background: "none", height: "42px" }} placeholder="Enter promo code" aria-label="Promo code" />
              <button className="btn primary">APPLY</button>
            </div>
            <div className="ap-ban mt-4" style={{ minHeight: "200px" }}>
              <div className="pimg"><img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" /></div>
              <div className="tx">
                <span className="badge nd" style={{ background: "var(--t-acc)", color: "var(--t-acc-ink)" }}>EXCLUSIVE OFFER</span>
                <div className="sm text-sm2 mt-3" style={{ color: "#fff" }}>Get</div>
                <div className="bt" style={{ fontSize: "36px" }}>25% OFF</div>
                <div className="sm text-sm2" style={{ color: "#fff" }}>your first order</div>
                <span className="code-chip mt-3 xs text-xs2" style={{ color: "#fff" }}>
                  {"Code: NAMASTE25 "}
                  <Icon name="copy" size={13} />
                </span>
              </div>
            </div>
            <div className="cx-sec">
              <h3>Best offers for you</h3>
              <Act as="a" go="/customer-app/offers">
                View all
                <Icon name="chevR" size={14} />
              </Act>
            </div>
            <div className="ap-card2">
              <div className="cx-card p text-center">
                <div className="flex items-center justify-center">
                  <span className="cx-t t-orange lg"><Icon name="percent" size={24} /></span>
                </div>
                <div style={{ fontSize: "20px", fontWeight: "900", marginTop: "8px" }}>25% OFF</div>
                <div className="xs text-xs2 mut">orders above $100</div>
                <span className="ap-chip-code mt-3">
                  {"Code: "}
                  <b>NAMASTE25</b>
                </span>
                <div className="xs text-xs2 mut mt-2">Valid till 31/12/2026</div>
              </div>
              <div className="cx-card p text-center">
                <div className="flex items-center justify-center">
                  <span className="cx-t t-violet lg"><Icon name="percent" size={24} /></span>
                </div>
                <div style={{ fontSize: "20px", fontWeight: "900", marginTop: "8px" }}>20% OFF</div>
                <div className="xs text-xs2 mut">orders above $40</div>
                <span className="ap-chip-code mt-3">
                  {"Code: "}
                  <b>WELCOME20</b>
                </span>
                <div className="xs text-xs2 mut mt-2">Valid till 31/12/2026</div>
              </div>
            </div>
            <div className="cx-sec"><h3>{"Bank & wallet offers"}</h3></div>
            <div className="cx-card">
              <div className="cx-li">
                <span className="cx-t t-teal"><Icon name="card" size={20} /></span>
                <div className="tx2">
                  <b>10% instant discount</b>
                  <small>Chase Sapphire cards · max $15</small>
                </div>
              </div>
              <div className="cx-li">
                <span className="cx-t t-yellow"><Icon name="phone" size={20} /></span>
                <div className="tx2">
                  <b>$5 cashback</b>
                  <small>Apple Pay · first order</small>
                </div>
              </div>
              <div className="cx-li">
                <span className="cx-t t-green"><Icon name="wallet" size={20} /></span>
                <div className="tx2">
                  <b>Extra 5% back</b>
                  <small>Restaurant wallet top-ups</small>
                </div>
              </div>
            </div>
          </div>
          <nav className="ap-tab">
            <Act as="a" go="/customer-app/home">
              <Icon name="home" size={22} />
              Home
            </Act>
            <Act as="a" go="/customer-app/menu-categories">
              <Icon name="book" size={22} />
              Menu
            </Act>
            <Act as="a" go="/customer-app/offers" className="on">
              <Icon name="tag" size={22} />
              Offers
            </Act>
            <Act as="a" go="/customer-app/order-history">
              <Icon name="receipt" size={22} />
              Orders
            </Act>
            <Act as="a" go="/customer-app/profile">
              <Icon name="user" size={22} />
              Account
            </Act>
          </nav>
        </div>
      </div>
    </>
  );
}

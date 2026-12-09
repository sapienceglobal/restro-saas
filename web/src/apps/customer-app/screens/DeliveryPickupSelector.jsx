/* Customer app · Delivery / pickup selector
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function DeliveryPickupSelector() {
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
            <div className="tt">{"How & when"}</div>
          </div>
          <div className="ps-b">
            <div className="svc-sw">
              <button>
                <Icon name="truck" size={16} />
                Delivery
              </button>
              <button className="on">
                <Icon name="store" size={16} />
                Pickup
              </button>
            </div>
            <div className="cx-card p mt-3 flex items-center gap-3">
              <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                <img src="/img/themes/indian/hero.jpg" alt="" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <b>Masala House Flagship</b>
                <div className="xs text-xs2 mut">1182 Lexington Ave, New York</div>
                <div className="cx-meta">
                  <span>
                    <Icon name="nav" size={12} />
                    0.8 km
                  </span>
                  <span>
                    <Icon name="clock" size={12} />
                    Ready in 20 min
                  </span>
                </div>
              </div>
            </div>
            <div className="cx-sec"><h3>When?</h3></div>
            <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="opt">
                <div className="flex items-center gap-2.5">
                  <span className="cx-t t-violet"><Icon name="zap" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">ASAP</b>
                    <div className="xs text-xs2 mut">15–20 min</div>
                  </div>
                </div>
              </div>
              <div className="opt on">
                <div className="flex items-center gap-2.5">
                  <span className="cx-t t-blue"><Icon name="cal" size={20} /></span>
                  <div>
                    <b className="sm text-sm2">Schedule</b>
                    <div className="xs text-xs2 mut">Today 6:45 PM</div>
                  </div>
                </div>
              </div>
            </Choice>
            <div className="cx-chips mt-3">
              <span className="cx-chip on">Today</span>
              <span className="cx-chip">Tomorrow</span>
              <span className="cx-chip">Sat 21</span>
              <span className="cx-chip">Sun 22</span>
            </div>
            <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
              <button className="btn" style={{ borderRadius: "14px" }}>6:15 PM</button>
              <button className="btn" style={{ borderRadius: "14px" }}>6:30 PM</button>
              <button className="btn primary" style={{ borderRadius: "14px" }}>6:45 PM</button>
              <button className="btn" style={{ borderRadius: "14px" }}>7:00 PM</button>
              <button className="btn disabled" style={{ borderRadius: "14px" }}>7:15 PM</button>
              <button className="btn" style={{ borderRadius: "14px" }}>7:30 PM</button>
            </div>
            <div className="cx-sec"><h3>Curbside pickup</h3></div>
            <div className="cx-card">
              <div className="cx-li">
                <span className="cx-t t-teal"><Icon name="truck" size={20} /></span>
                <div className="tx2">
                  <b>I’ll wait in my car</b>
                  <small>Tap “I’m here” when you arrive</small>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
            </div>
          </div>
          <div className="ap-f">
            <Act as="button" go="/customer-app/checkout" className="btn primary lg btn-block">
              <Icon name="check" size={17} />
              <span>Confirm · Today 6:45 PM</span>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

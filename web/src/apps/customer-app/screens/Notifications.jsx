/* Customer app · Notifications
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Notifications() {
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
            <div className="tt">Notifications</div>
            <a className="sm text-sm2 b font-b pri-c" style={{ cursor: "pointer" }}>Mark all read</a>
          </div>
          <div className="ps-b">
            <div className="cx-grp" style={{ marginTop: "4px" }}>Today</div>
            <div className="cx-card">
              <div className="cx-li">
                <span className="cx-t t-blue"><Icon name="truck" size={20} /></span>
                <div className="tx2">
                  <b>Your order is on the way</b>
                  <small>Zara is 6 min away</small>
                </div>
                <span className="xs text-xs2 mut">2m</span>
              </div>
              <div className="cx-li">
                <span className="cx-t t-green"><Icon name="checkc" size={20} /></span>
                <div className="tx2">
                  <b>Order accepted</b>
                  <small>Masala House is preparing #SR-10492</small>
                </div>
                <span className="xs text-xs2 mut">18m</span>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "46px", height: "46px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d7.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>New: Gulab Jamun</b>
                  <small>Just added to the menu — try it today</small>
                </div>
                <span className="xs text-xs2 mut">3h</span>
              </div>
            </div>
            <div className="cx-grp">Earlier</div>
            <div className="cx-card" style={{ opacity: ".85" }}>
              <div className="cx-li">
                <span className="cx-t t-yellow"><Icon name="gift" size={20} /></span>
                <div className="tx2">
                  <b>You unlocked a reward 🎉</b>
                  <small>A free dessert is ready to redeem</small>
                </div>
                <span className="xs text-xs2 mut">2d</span>
              </div>
              <div className="cx-li">
                <span className="cx-t t-pink"><Icon name="tag" size={20} /></span>
                <div className="tx2">
                  <b>Flat 25% off your first order</b>
                  <small>Use NAMASTE25</small>
                </div>
                <span className="xs text-xs2 mut">4d</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

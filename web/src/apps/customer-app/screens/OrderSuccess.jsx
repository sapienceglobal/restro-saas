/* Customer app · Order success
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OrderSuccess() {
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
          <div className="ps-b">
            <div className="cx-conf">
              <i style={{ left: "0px", top: "0px", background: "#F59E0B", transform: "rotate(0deg)" }} />
              <i style={{ left: "37px", top: "53px", background: "#EC4899", transform: "rotate(40deg)" }} />
              <i style={{ left: "74px", top: "106px", background: "#10B981", transform: "rotate(80deg)" }} />
              <i style={{ left: "111px", top: "39px", background: "#3B82F6", transform: "rotate(120deg)" }} />
              <i style={{ left: "148px", top: "92px", background: "#8B5CF6", transform: "rotate(160deg)" }} />
              <i style={{ left: "185px", top: "25px", background: "#EF4444", transform: "rotate(200deg)" }} />
              <i style={{ left: "222px", top: "78px", background: "#F59E0B", transform: "rotate(240deg)" }} />
              <i style={{ left: "259px", top: "11px", background: "#EC4899", transform: "rotate(280deg)" }} />
              <i style={{ left: "296px", top: "64px", background: "#10B981", transform: "rotate(320deg)" }} />
              <i style={{ left: "3px", top: "117px", background: "#3B82F6", transform: "rotate(360deg)" }} />
              <i style={{ left: "40px", top: "50px", background: "#8B5CF6", transform: "rotate(400deg)" }} />
              <i style={{ left: "77px", top: "103px", background: "#EF4444", transform: "rotate(440deg)" }} />
              <i style={{ left: "114px", top: "36px", background: "#F59E0B", transform: "rotate(480deg)" }} />
              <i style={{ left: "151px", top: "89px", background: "#EC4899", transform: "rotate(520deg)" }} />
            </div>
            <div className="text-center" style={{ paddingTop: "40px" }}>
              <div className="cx-done"><Icon name="check" size={52} /></div>
              <div style={{ fontSize: "28px", fontWeight: "900", letterSpacing: "-.03em", marginTop: "30px" }}>
                Order placed!
              </div>
              <p className="sm text-sm2 mut mt-1">Masala House has received your order</p>
            </div>
            <div className="cx-card p mt-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="xs text-xs2 mut">Order ID</div>
                  <b>#SR-10492</b>
                </div>
                <div className="text-right">
                  <div className="xs text-xs2 mut">Arriving</div>
                  <b>7:15 – 7:25 PM</b>
                </div>
              </div>
              <div className="dvd" />
              <div className="flex items-center gap-2">
                <div className="pimg" style={{ width: "44px", height: "44px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
                </div>
                <div className="pimg" style={{ width: "44px", height: "44px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" />
                </div>
                <div className="pimg" style={{ width: "44px", height: "44px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" />
                </div>
                <span className="xs text-xs2 mut" style={{ marginLeft: "4px" }}>4 items · $43.22</span>
              </div>
            </div>
            <div className="cx-card p mt-3 flex items-center gap-3" style={{ background: "var(--t-soft)" }}>
              <span className="cx-t t-yellow"><Icon name="award" size={20} /></span>
              <div className="f1 flex-1 min-w-0">
                <b>+570 points earned</b>
                <div className="xs text-xs2 mut">10 away from a free dessert</div>
              </div>
            </div>
          </div>
          <div className="ap-f">
            <div className="flex flex-col gap-2">
              <Act as="button" go="/customer-app/live-tracking" className="btn primary lg btn-block">
                <Icon name="nav" size={17} />
                <span>Track order</span>
              </Act>
              <Act as="button" go="/customer-app/home" className="btn ghost lg btn-block"><span>Back to home</span></Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

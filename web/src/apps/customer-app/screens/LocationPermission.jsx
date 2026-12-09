/* Customer app · Location permission
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function LocationPermission() {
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
            <div className="cx-ring">
              <div className="pimg"><img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" /></div>
              <span className="pin"><Icon name="pin" size={26} /></span>
            </div>
            <div className="text-center" style={{ marginTop: "46px" }}>
              <div style={{ fontSize: "25px", fontWeight: "900", letterSpacing: "-.02em" }}>
                Find the kitchen
                <br />
                nearest to you
              </div>
              <p className="sm text-sm2 mut mt-2">Share your location for accurate delivery times and fees.</p>
            </div>
            <div className="cx-card mt-4">
              <div className="cx-li">
                <span className="cx-t t-violet"><Icon name="truck" size={20} /></span>
                <div className="tx2">
                  <b>Faster delivery</b>
                  <small>Routed from the closest kitchen</small>
                </div>
              </div>
              <div className="cx-li">
                <span className="cx-t t-blue"><Icon name="tag" size={20} /></span>
                <div className="tx2">
                  <b>Local offers</b>
                  <small>Deals available in your area</small>
                </div>
              </div>
              <div className="cx-li">
                <span className="cx-t t-teal"><Icon name="shield" size={20} /></span>
                <div className="tx2">
                  <b>{"Private & secure"}</b>
                  <small>Used only while you order</small>
                </div>
              </div>
            </div>
          </div>
          <div className="ap-f">
            <div className="flex flex-col gap-2">
              <Act as="button" go="/customer-app/select-restaurant" className="btn primary lg btn-block">
                <Icon name="target" size={17} />
                <span>Allow location access</span>
              </Act>
              <Act as="button" go="/customer-app/addresses" className="btn ghost lg btn-block">
                <span>Enter address manually</span>
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

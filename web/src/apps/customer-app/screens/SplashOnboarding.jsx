/* Customer app · Splash / onboarding
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function SplashOnboarding() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap">
          <div className="ap-splash">
            <div className="top items-start">
              <div className="pimg" style={{ height: "100%" }}>
                <img src="/img/themes/indian/hero.jpg" alt="" loading="lazy" />
              </div>
              <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(0,0,0,.55),rgba(0,0,0,.05) 50%)" }} />
              <div className="lg text-[18px]">
                <div className="ap-logo f1 flex-1 min-w-0 big">
                  <span className="mk2">M</span>
                  <span className="w">
                    <b>Masala House</b>
                    <small>Indian</small>
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3" style={{ padding: "6px 22px 30px", flex: "1", justifyContent: "flex-end", zIndex: "1" }}>
              <div className="text-center">
                <div style={{ fontSize: "24px", fontWeight: "800" }}>Welcome to</div>
                <div className="td" style={{ fontSize: "34px", color: "var(--t-pri)", marginTop: "2px" }}>Masala House</div>
                <p className="sm text-sm2 mut mt-2">
                  Royal Indian kitchen
                  <br />
                  delivered to your doorstep.
                </p>
              </div>
              <Act as="div" go="/customer-app/menu-categories" className="ap-cta a mt-2">
                <Icon name="book" size={22} />
                <span className="f1 flex-1 min-w-0">EXPLORE OUR MENU</span>
                <Icon name="arrowR" size={18} />
              </Act>
              <Act as="div" go="/customer-app/location-permission" className="ap-cta b">
                <Icon name="bag" size={22} />
                <span className="f1 flex-1 min-w-0">ORDER ONLINE</span>
                <Icon name="arrowR" size={18} />
              </Act>
              <Act as="div" go="/customer-app/select-restaurant" className="ap-cta c">
                <Icon name="cal" size={22} />
                <span className="f1 flex-1 min-w-0">RESERVE A TABLE</span>
                <Icon name="arrowR" size={18} />
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

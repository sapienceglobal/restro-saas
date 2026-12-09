/* Customer app · Login / OTP
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function LoginOtp() {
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
            <div className="tt" />
          </div>
          <div className="ps-b">
            <div className="text-center" style={{ paddingTop: "8px" }}>
              <div className="ap-logo f1 flex-1 min-w-0 big2">
                <span className="mk2">M</span>
                <span className="w">
                  <b>Masala House</b>
                  <small>Indian</small>
                </span>
              </div>
              <div style={{ fontSize: "28px", fontWeight: "900", letterSpacing: "-.03em", marginTop: "12px" }}>
                {"Welcome "}
                <span className="pri-c">back!</span>
              </div>
              <p className="sm text-sm2 mut mt-1">Sign in to earn points and reorder faster.</p>
            </div>
            <div className="cx-card p mt-4">
              <div className="svc-sw">
                <button className="on">Sign in</button>
                <button>Register</button>
              </div>
              <div className="lbl-t mt-4 mb-2">Mobile number</div>
              <div className="cx-search" style={{ margin: "0" }}>
                <div className="box">
                  <b style={{ color: "var(--t-ink)" }}>🇺🇸 +1</b>
                  <span style={{ width: "1px", height: "22px", background: "var(--t-line)" }} />
                  <input defaultValue="212 555 0142" aria-label="Mobile number" />
                </div>
              </div>
              <div className="lbl-t mt-4 mb-2">Enter the 6-digit code</div>
              <div className="cx-otp">
                <span>7</span>
                <span>3</span>
                <span>9</span>
                <span>1</span>
                <span className="on" />
                <span />
              </div>
              <div className="flex items-center justify-between sm text-sm2 mt-3">
                <span className="mut">Didn’t get it?</span>
                <a className="pri-c b font-b">Resend in 0:27</a>
              </div>
              <div className="mt-4">
                <Act as="button" go="/customer-app/checkout" className="btn primary lg btn-block">
                  <Icon name="arrowR" size={17} />
                  <span>{"Verify & continue"}</span>
                </Act>
              </div>
              <div className="flex items-center gap-3 mut xs b mt-4" style={{ alignItems: "center" }}>
                <span className="f1 flex-1 min-w-0" style={{ height: "1px", background: "var(--t-line)" }} />
                OR
                <span className="f1 flex-1 min-w-0" style={{ height: "1px", background: "var(--t-line)" }} />
              </div>
              <div className="grid gap-4 grid-cols-2 mt-3" style={{ gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <button className="btn lg">
                  <Icon name="globe" size={17} />
                  <span>Google</span>
                </button>
                <button className="btn dark lg"><span>Apple</span></button>
              </div>
            </div>
            <Act as="div" go="/customer-app/checkout" className="cx-card p mt-3 flex items-center gap-3" style={{ cursor: "pointer" }}>
              <span className="cx-t t-orange"><Icon name="user" size={20} /></span>
              <div className="f1 flex-1 min-w-0">
                <b className="pri-c">Continue as guest</b>
                <div className="xs text-xs2 mut">Order without creating an account</div>
              </div>
              <Icon name="chevR" size={18} />
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

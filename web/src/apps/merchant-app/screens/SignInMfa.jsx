/* Merchant app · Sign in / MFA
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function SignInMfa() {
  return (
    <>
      <div className="ps">
        <div className="ps-sb">
          <span>9:41</span>
          <span className="r">
            <Icon name="signal" size={16} />
            <Icon name="wifi" size={16} />
            <Icon name="battery" size={22} />
          </span>
        </div>
        <div className="ps-b" style={{ paddingBottom: "0" }}>
          <div className="mx-login">
            <div style={{ display: "flex", justifyContent: "center", paddingTop: "6px" }}>
              <div className="mx-logo big">
                <span className="mk">S</span>
                <div>
                  <b>{"Saffron & Sage"}</b>
                  <small>Restaurant partner</small>
                </div>
              </div>
            </div>
            <h1>
              {"Welcome "}
              <em>back!</em>
            </h1>
            <p className="text-center sm text-sm2 m text-ink-3" style={{ marginTop: "-8px" }}>
              Sign in to manage orders, menu and sales on the go.
            </p>
            <div className="mx-panel">
              <div className="mx-sw">
                <b>Sign in</b>
                <span>Staff PIN</span>
              </div>
              <div className="mx-lbl">Work email</div>
              <div className="mx-in">
                <span className="ic3"><Icon name="mail" size={18} /></span>
                <input placeholder="you@restaurant.com" defaultValue="maya@saffronandsage.com" aria-label="Work email" />
              </div>
              <div className="mx-lbl">Password</div>
              <div className="mx-in">
                <span className="ic3"><Icon name="lock" size={18} /></span>
                <input placeholder="Enter your password" defaultValue="••••••••••" aria-label="Password" />
                <span className="m text-ink-3" style={{ paddingRight: "8px" }}><Icon name="eye" size={19} /></span>
              </div>
              <div className="flex items-center justify-between mt-3 sm text-sm2">
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span>Remember me</span>
                </label>
                <a style={{ color: "var(--g2)", fontWeight: "800" }}>Forgot password?</a>
              </div>
              <Act as="div" go="/merchant-app/branch-selector" className="mx-cta mt-4">
                Sign in
                <Icon name="arrowR" size={19} />
              </Act>
              <div className="mx-or mt-4">OR</div>
              <div className="btn lg btn-block mt-3" style={{ background: "#fff", border: "1.5px solid var(--line)", borderRadius: "18px" }}>
                <Icon name="fingerprint" size={20} />
                {" Sign in with Face ID"}
              </div>
            </div>
            <Act as="div" go="/merchant-app/branch-selector" className="mx-guest">
              <span style={{ color: "var(--g2)" }}><Icon name="shield" size={24} /></span>
              <div className="f1 flex-1 min-w-0">
                <b>Two-factor protected</b>
                <span className="xs text-xs2 m text-ink-3">{"Owners & managers confirm with an authenticator code."}</span>
              </div>
              <Icon name="chevR" size={18} />
            </Act>
            <div className="mx-art"><img src="/img/themes/indian/hero.jpg" alt="" /></div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Rider app · Rider login
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function RiderLogin() {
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
                  <small>Delivery partner</small>
                </div>
              </div>
            </div>
            <h1>
              {"Let’s "}
              <em>ride!</em>
            </h1>
            <p className="text-center sm text-sm2 m text-ink-3" style={{ marginTop: "-8px" }}>
              Sign in with the phone number your manager registered.
            </p>
            <div className="mx-panel">
              <div className="mx-sw">
                <b>Phone</b>
                <span>Email</span>
              </div>
              <div className="mx-lbl">Mobile number</div>
              <div className="mx-in">
                <span className="ic3"><Icon name="phone" size={18} /></span>
                <input placeholder="+1 415 555 0188" defaultValue="+1 415 555 0188" aria-label="Mobile number" />
              </div>
              <div className="mx-lbl">Verification code</div>
              <div className="mx-in">
                <span className="ic3"><Icon name="shield" size={18} /></span>
                <input placeholder="6-digit code" defaultValue="519 307" aria-label="Verification code" />
              </div>
              <div className="flex items-center justify-between mt-3 sm text-sm2">
                <span className="m text-ink-3">Didn’t get it?</span>
                <a style={{ color: "var(--g2)", fontWeight: "800" }}>Resend in 0:24</a>
              </div>
              <Act as="div" go="/rider-app/rider-availability" className="mx-cta mt-4">
                Start riding
                <Icon name="arrowR" size={19} />
              </Act>
            </div>
            <Act as="div" go="/rider-app/rider-availability" className="mx-guest">
              <span style={{ color: "var(--g2)" }}><Icon name="pin" size={24} /></span>
              <div className="f1 flex-1 min-w-0">
                <b>Location while online</b>
                <span className="xs text-xs2 m text-ink-3">Shared with the store and customer only during your shift.</span>
              </div>
              <Icon name="chevR" size={18} />
            </Act>
            <div className="mx-art"><img src="/img/themes/burger/hero.jpg" alt="" /></div>
          </div>
        </div>
      </div>
    </>
  );
}

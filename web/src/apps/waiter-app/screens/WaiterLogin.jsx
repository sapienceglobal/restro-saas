/* Waiter app · Waiter login
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function WaiterLogin() {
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
                  <small>Floor service</small>
                </div>
              </div>
            </div>
            <h1>
              {"Ready for "}
              <em>service?</em>
            </h1>
            <p className="text-center sm text-sm2 m text-ink-3" style={{ marginTop: "-8px" }}>
              Clock in to start your shift on the floor.
            </p>
            <div className="mx-panel">
              <div className="mx-sw">
                <b>Staff PIN</b>
                <span>Email</span>
              </div>
              <div className="mx-lbl">Staff ID</div>
              <div className="mx-in">
                <span className="ic3"><Icon name="user" size={18} /></span>
                <input placeholder="Your staff ID" defaultValue="LEO-0147" aria-label="Staff ID" />
              </div>
              <div className="mx-lbl">4-digit PIN</div>
              <div className="mx-in">
                <span className="ic3"><Icon name="lock" size={18} /></span>
                <input placeholder="••••" defaultValue="•••" aria-label="4-digit PIN" />
                <span className="m text-ink-3" style={{ paddingRight: "8px" }}><Icon name="eye" size={19} /></span>
              </div>
              <div className="flex items-center justify-between mt-3 sm text-sm2">
                <span className="m text-ink-3">Section A · Lunch</span>
                <span className="badge ok">Shift 11:00 – 4:00</span>
              </div>
              <Act as="div" go="/waiter-app/table-map" className="mx-cta mt-4">
                Clock in
                <Icon name="arrowR" size={19} />
              </Act>
              <div className="mx-or mt-4">OR</div>
              <div className="btn lg btn-block mt-3" style={{ background: "#fff", border: "1.5px solid var(--line)", borderRadius: "18px" }}>
                <Icon name="fingerprint" size={20} />
                {" Use fingerprint"}
              </div>
            </div>
            <Act as="div" go="/waiter-app/table-map" className="mx-guest">
              <span style={{ color: "var(--g2)" }}><Icon name="shield" size={24} /></span>
              <div className="f1 flex-1 min-w-0">
                <b>Manager override</b>
                <span className="xs text-xs2 m text-ink-3">Ask a manager to unlock with their PIN.</span>
              </div>
              <Icon name="chevR" size={18} />
            </Act>
            <div className="mx-art"><img src="/img/themes/italian/hero.jpg" alt="" /></div>
          </div>
        </div>
      </div>
    </>
  );
}

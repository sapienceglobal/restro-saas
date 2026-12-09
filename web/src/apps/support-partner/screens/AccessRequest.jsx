/* Support & Partner · Access request
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function AccessRequest() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Request tenant access</h1>
          <div className="sub">Delegated access is time-boxed, consented and recorded</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Tenant</label>
                <div className="inp-ic">
                  <Icon name="search" size={17} />
                  <input className="inp" placeholder="" defaultValue="Saffron & Sage" />
                </div>
              </div>
              <div className="field">
                <label>Linked case</label>
                <input className="inp" type="text" placeholder="" defaultValue="#48812" />
              </div>
              <div className="field">
                <label>Access scope</label>
                <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="opt on"><span className="sm text-sm2 b font-b">Read-only (recommended)</span></div>
                  <div className="opt"><span className="sm text-sm2 b font-b">Read + write: Menu</span></div>
                  <div className="opt"><span className="sm text-sm2 b font-b">Read + write: Settings</span></div>
                </Choice>
              </div>
              <div className="field">
                <label>Duration</label>
                <Choice as="div" item=":scope>button" className="seg" role="tablist">
                  <button role="tab">15 min</button>
                  <button className="on" role="tab">30 min</button>
                  <button role="tab">60 min</button>
                </Choice>
              </div>
              <div className="field">
                <label>Reason (shown to tenant)</label>
                <textarea className="ta" rows="3" placeholder="" defaultValue="Investigate failing Uber Eats menu sync (integration logs)." />
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Request tenant owner consent</div>
                  <div className="d">Owner receives email + in-app approval</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button className="btn ghost"><span>Cancel</span></button>
                <Act as="button" toast="Consent request sent to owner" className="btn primary">
                  <Icon name="send" size={17} />
                  <span>Send request</span>
                </Act>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>What the tenant sees</h3></div></div>
          <div className="card-b">
            <div className="mock p-4">
              <div className="flex items-center gap-2">
                <span className="sq warn"><Icon name="shield" size={18} /></span>
                <b>Support access request</b>
              </div>
              <p className="sm text-sm2 text-ink-2 mt-2">
                {"Priya from Sapience Support requests "}
                <b>read-only</b>
                {" access for "}
                <b>30 minutes</b>
                {" to investigate case #48812."}
              </p>
              <div className="flex items-center gap-2 mt-3">
                <button className="btn sm"><span>Deny</span></button>
                <button className="btn sm primary"><span>Allow</span></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

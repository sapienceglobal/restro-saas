/* Super Admin · Global configuration
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function GlobalConfiguration() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Global configuration</h1>
          <div className="sub">Platform-wide defaults · changes require 2-person approval</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Commerce</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Default platform transaction fee</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="0.5" />
                  <span className="suf">%</span>
                </div>
              </div>
              <div className="field">
                <label>Max order value (fraud guard)</label>
                <div className="inp-g">
                  <span className="pre">$</span>
                  <input className="inp" placeholder="" defaultValue="2,500" />
                </div>
              </div>
              <div className="field">
                <label>Cart quote TTL</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="10" />
                  <span className="suf">min</span>
                </div>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Require re-quote on stale prices</div></div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>{"Auth & sessions"}</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Access token lifetime</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="15" />
                  <span className="suf">min</span>
                </div>
              </div>
              <div className="field">
                <label>Refresh token rotation</label>
                <select className="sel">
                  <option>On every use</option>
                  <option>Daily</option>
                </select>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Enforce MFA for privileged tenant roles</div></div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Allow social login for diners</div></div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Rate limits</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Public storefront API</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="120" />
                  <span className="suf">req/min/IP</span>
                </div>
              </div>
              <div className="field">
                <label>Tenant API</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="600" />
                  <span className="suf">req/min/key</span>
                </div>
              </div>
              <div className="field">
                <label>OTP sends</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="5" />
                  <span className="suf">per hour</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Feature flags (global)</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">AI menu descriptions (beta)</div>
                <div className="d">5% rollout</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">New checkout v2</div>
                <div className="d">50% rollout</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Offline POS queue</div>
                <div className="d">GA</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Kiosk mode</div>
                <div className="d">Internal only</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

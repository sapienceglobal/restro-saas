/* Merchant Admin · Location settings
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function LocationSettings() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Locations
            <Icon name="chevR" size={12} />
            Downtown
          </div>
          <h1>Downtown</h1>
          <div className="sub">Location settings</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn ghost"><span>Discard</span></button>
          <Act as="button" toast="Location settings saved" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save changes</span>
          </Act>
        </div>
      </div>
      <Choice as="div" item=":scope>button" className="tabs" role="tablist">
        <button className="on" role="tab">General</button>
        <button role="tab">Contact</button>
        <button role="tab">{"Tax & invoicing"}</button>
        <button role="tab">Devices</button>
        <button role="tab">Integrations</button>
      </Choice>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Basic information</h3></div></div>
            <div className="card-b">
              <div className="form">
                <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                  <div className="field">
                    <label>Location name</label>
                    <input className="inp" type="text" placeholder="" defaultValue="Downtown" />
                  </div>
                  <div className="field">
                    <label>Internal code</label>
                    <input className="inp" type="text" placeholder="" defaultValue="SS-DT-01" />
                    <div className="hint">Used on receipts and reports</div>
                  </div>
                </div>
                <div className="field">
                  <label>Street address</label>
                  <input className="inp" type="text" placeholder="" defaultValue="214 Market Street" />
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="field">
                    <label>City</label>
                    <input className="inp" type="text" placeholder="" defaultValue="San Francisco" />
                  </div>
                  <div className="field">
                    <label>Postal code</label>
                    <input className="inp" type="text" placeholder="" defaultValue="94103" />
                  </div>
                  <div className="field">
                    <label>Country</label>
                    <select className="sel" defaultValue="United States">
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                      <option>India</option>
                    </select>
                  </div>
                </div>
                <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                  <div className="field">
                    <label>Time zone</label>
                    <select className="sel">
                      <option>America/Los_Angeles (UTC−8)</option>
                      <option>America/New_York (UTC−5)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Currency</label>
                    <select className="sel">
                      <option>USD — US Dollar</option>
                      <option>EUR — Euro</option>
                      <option>INR — Indian Rupee</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>{"Tax & receipts"}</h3></div></div>
            <div className="card-b">
              <div className="form">
                <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                  <div className="field">
                    <label>Tax registration ID</label>
                    <input className="inp" type="text" placeholder="" defaultValue="US-CA-88214-01" />
                  </div>
                  <div className="field">
                    <label>Default tax rate</label>
                    <div className="inp-g">
                      <input className="inp" placeholder="" defaultValue="8.625" />
                      <span className="suf">%</span>
                    </div>
                  </div>
                </div>
                <div className="srow">
                  <div className="f1 flex-1 min-w-0">
                    <div className="t">Prices include tax</div>
                    <div className="d">Show tax-inclusive prices on menus and storefront</div>
                  </div>
                  <label className="tg">
                    <input type="checkbox" />
                    <i />
                  </label>
                </div>
                <div className="srow">
                  <div className="f1 flex-1 min-w-0">
                    <div className="t">Print fiscal receipt</div>
                    <div className="d">Required in some regions — verify with local rules</div>
                  </div>
                  <label className="tg">
                    <input type="checkbox" defaultChecked />
                    <i />
                  </label>
                </div>
                <div className="field">
                  <label>Receipt footer</label>
                  <textarea className="ta" rows="2" placeholder="" defaultValue="Thank you for dining with Saffron & Sage! Rate us at saffronandsage.com/review" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Pin location</h3></div></div>
            <div className="card-b">
              <div className="map" style={{ height: "200px" }}>
                <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                  <rect width="400" height="260" fill="#E8EDE6" />
                  <path d="M0 190 C80 170 120 230 210 205 S330 160 400 175 V260 H0z" fill="#CFE3EE" />
                  <rect x="250" y="20" width="90" height="60" rx="8" fill="#D6E8CF" />
                  <rect x="40" y="40" width="60" height="40" rx="6" fill="#D6E8CF" />
                  <g stroke="#fff" strokeLinecap="round">
                    <path d="M-10 120 H410" strokeWidth="10" />
                    <path d="M150 -10 V270" strokeWidth="10" />
                    <path d="M-10 60 L410 100" strokeWidth="6" />
                    <path d="M300 -10 L260 270" strokeWidth="6" />
                    <path d="M60 -10 L90 270" strokeWidth="4" />
                    <path d="M-10 160 H230" strokeWidth="4" />
                    <path d="M200 20 H380" strokeWidth="4" />
                  </g>
                  <g stroke="#F3D98B" strokeLinecap="round"><path d="M-10 120 H410" strokeWidth="3" /></g>
                  <g transform="translate(200,120)">
                    <circle r="16" style={{ fill: "var(--pri)", opacity: ".18" }} />
                    <circle r="8" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                  </g>
                </svg>
              </div>
              <div className="sm text-sm2 m text-ink-3 mt-2">Drag pin to adjust · lat 37.7749, lng −122.4194</div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Status</h3></div></div>
            <div className="card-b">
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Accepting orders</div>
                  <div className="d">Pause to stop new online orders</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Show on storefront</div></div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Busy mode</div>
                  <div className="d">Adds +15 min to quoted times</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Danger zone</h3></div></div>
            <div className="card-b">
              <p className="sm text-sm2 m text-ink-3 mb-3">
                Archiving hides this location everywhere. Historical data is kept per retention policy.
              </p>
              <button className="btn danger">
                <Icon name="trash" size={17} />
                <span>Archive location</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

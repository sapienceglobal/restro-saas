/* Merchant Admin · Loyalty rules
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function LoyaltyRules() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Loyalty program</h1>
          <div className="sub">“Saffron Rewards” · 9,214 members</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <label className="tg">
            <input type="checkbox" defaultChecked />
            <i />
            <span>Program active</span>
          </label>
          <button className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Earning</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Points per $1 spent</label>
                <input className="inp" type="number" placeholder="" defaultValue="10" />
              </div>
              <div className="field">
                <label>Bonus on first app order</label>
                <input className="inp" type="number" placeholder="" defaultValue="200" />
              </div>
              <div className="field">
                <label>Birthday reward</label>
                <select className="sel">
                  <option>Free dessert</option>
                  <option>500 points</option>
                  <option>None</option>
                </select>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Earn on delivery fees</div></div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Earn on aggregator orders</div>
                  <div className="d">Not available — no customer identity</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Tiers</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <span className="sq" style={{ background: "#B0743A22", color: "#B0743A" }}><Icon name="award" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Bronze</div>
                <div className="d">0+ pts / year</div>
              </div>
              <b className="sm text-sm2">1×</b>
            </div>
            <div className="srow">
              <span className="sq" style={{ background: "#9AA4AE22", color: "#9AA4AE" }}><Icon name="award" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Silver</div>
                <div className="d">2,000+ pts / year</div>
              </div>
              <b className="sm text-sm2">1.25×</b>
            </div>
            <div className="srow">
              <span className="sq" style={{ background: "#E9A21B22", color: "#E9A21B" }}><Icon name="award" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Gold</div>
                <div className="d">6,000+ pts / year</div>
              </div>
              <b className="sm text-sm2">1.5× · free delivery</b>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h">
            <div><h3>Rewards catalog</h3></div>
            <div className="flex items-center gap-2">
              <button className="btn sm icon"><Icon name="plus" size={15} /></button>
            </div>
          </div>
          <div className="card-b">
            <div className="mrow">
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b sm text-sm2">Free Loaded Truffle Fries</div>
                <div className="xs text-xs2 m text-ink-3">800 pts</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow">
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b sm text-sm2">Free Iced Matcha Latte</div>
                <div className="xs text-xs2 m text-ink-3">600 pts</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow">
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b sm text-sm2">Free Classic Tiramisu</div>
                <div className="xs text-xs2 m text-ink-3">1,000 pts</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow">
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b sm text-sm2">Free Smash Burger Deluxe</div>
                <div className="xs text-xs2 m text-ink-3">1,800 pts</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h">
            <div><h3>Points liability</h3></div>
            <div className="flex items-center gap-2"><span className="badge warn nd">$4,812 outstanding</span></div>
          </div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 180" role="img" aria-label="Line chart">
              <defs>
                <linearGradient id="g7fema" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                  <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                </linearGradient>
              </defs>
              <line x1="38" x2="632" y1="154" y2="154" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="30" y="158" textAnchor="end">0</text>
              <line x1="38" x2="632" y1="118.5" y2="118.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="122.5" textAnchor="end">13k</text>
              <line x1="38" x2="632" y1="83" y2="83" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="87" textAnchor="end">25k</text>
              <line x1="38" x2="632" y1="47.5" y2="47.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="51.5" textAnchor="end">38k</text>
              <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="16" textAnchor="end">50k</text>
              <text x="38" y="174" textAnchor="middle">Dec</text>
              <text x="146" y="174" textAnchor="middle">Feb</text>
              <text x="254" y="174" textAnchor="middle">Apr</text>
              <text x="362" y="174" textAnchor="middle">Jun</text>
              <text x="470" y="174" textAnchor="middle">Aug</text>
              <text x="578" y="174" textAnchor="middle">Oct</text>
              <text x="632" y="174" textAnchor="middle">Nov</text>
              <path d="M38.0,68.8 L38.0,68.8 L92.0,47.1 L146.0,51.0 L200.0,28.5 L254.0,44.1 L308.0,29.6 L362.0,48.4 L416.0,38.1 L470.0,36.6 L524.0,30.8 L578.0,27.0 L632.0,27.4 L632,154 L38,154 Z" fill="url(#g7fema)" />
              <polyline points="38.0,68.8 92.0,47.1 146.0,51.0 200.0,28.5 254.0,44.1 308.0,29.6 362.0,48.4 416.0,38.1 470.0,36.6 524.0,30.8 578.0,27.0 632.0,27.4" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="632" cy="27.429719999999996" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}

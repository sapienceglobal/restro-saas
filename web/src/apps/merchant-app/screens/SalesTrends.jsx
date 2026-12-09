/* Merchant app · Sales trends
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function SalesTrends() {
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
        <div className="ps-h">
          <Act as="button" go="/merchant-app/daily-sales" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Trends</h2>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button role="tab">Week</button>
            <button className="on" role="tab">Month</button>
            <button role="tab">Quarter</button>
          </Choice>
          <div className="card mt-3">
            <div className="card-b" style={{ padding: "12px" }}>
              <div className="legend">
                <span>
                  <i style={{ background: "var(--pri)" }} />
                  This month
                </span>
                <span>
                  <i style={{ background: "#9AA4AE" }} />
                  Last month
                </span>
              </div>
              <div className="mt-2">
                <svg className="chart" viewBox="0 0 340 160" role="img" aria-label="Line chart">
                  <defs>
                    <linearGradient id="g5a2qx" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                      <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                    </linearGradient>
                  </defs>
                  <line x1="38" x2="332" y1="134" y2="134" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                  <text x="30" y="138" textAnchor="end">0</text>
                  <line x1="38" x2="332" y1="103.5" y2="103.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="30" y="107.5" textAnchor="end">500</text>
                  <line x1="38" x2="332" y1="73" y2="73" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="30" y="77" textAnchor="end">1.0k</text>
                  <line x1="38" x2="332" y1="42.5" y2="42.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="30" y="46.5" textAnchor="end">1.5k</text>
                  <line x1="38" x2="332" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                  <text x="30" y="16" textAnchor="end">2.0k</text>
                  <text x="38" y="154" textAnchor="middle">Nov 1</text>
                  <text x="119.66666666666667" y="154" textAnchor="middle">Nov 6</text>
                  <text x="201.33333333333334" y="154" textAnchor="middle">Nov 11</text>
                  <text x="283" y="154" textAnchor="middle">Nov 16</text>
                  <text x="332" y="154" textAnchor="middle">Nov 19</text>
                  <path d="M38.0,97.4 L38.0,97.4 L54.3,84.5 L70.7,82.8 L87.0,79.7 L103.3,77.5 L119.7,80.5 L136.0,94.6 L152.3,100.0 L168.7,101.0 L185.0,84.8 L201.3,92.1 L217.7,78.8 L234.0,74.6 L250.3,78.6 L266.7,77.5 L283.0,72.3 L299.3,87.3 L315.7,91.6 L332.0,92.1 L332,134 L38,134 Z" fill="url(#g5a2qx)" />
                  <polyline points="38.0,97.4 54.3,84.5 70.7,82.8 87.0,79.7 103.3,77.5 119.7,80.5 136.0,94.6 152.3,100.0 168.7,101.0 185.0,84.8 201.3,92.1 217.7,78.8 234.0,74.6 250.3,78.6 266.7,77.5 283.0,72.3 299.3,87.3 315.7,91.6 332.0,92.1" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <polyline points="38.0,99.8 54.3,94.8 70.7,92.1 87.0,82.1 103.3,90.4 119.7,86.8 136.0,97.0 152.3,99.6 168.7,100.8 185.0,98.9 201.3,101.8 217.7,96.1 234.0,84.7 250.3,88.2 266.7,86.2 283.0,91.9 299.3,94.1 315.7,103.1 332.0,105.8" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="5 5" />
                  <circle cx="332" cy="92.093" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
                </svg>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Top items</h3>
          </div>
          <div className="li">
            <b className="m text-ink-3" style={{ width: "16px" }}>1</b>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Loaded Truffle Fries</div>
            <span className="sm text-sm2">1104</span>
          </div>
          <div className="li">
            <b className="m text-ink-3" style={{ width: "16px" }}>2</b>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Smash Burger Deluxe</div>
            <span className="sm text-sm2">988</span>
          </div>
          <div className="li">
            <b className="m text-ink-3" style={{ width: "16px" }}>3</b>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Butter Chicken Bowl</div>
            <span className="sm text-sm2">845</span>
          </div>
          <div className="li">
            <b className="m text-ink-3" style={{ width: "16px" }}>4</b>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0 sm text-sm2 b font-b">Wood-fired Margherita</div>
            <span className="sm text-sm2">760</span>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/merchant-app/dashboard">
            <Icon name="home" size={23} />
            Today
          </Act>
          <Act as="a" go="/merchant-app/incoming-orders">
            <Icon name="bag" size={23} />
            Orders
            <span className="pill-count">3</span>
          </Act>
          <Act as="a" go="/merchant-app/menu-availability">
            <Icon name="book" size={23} />
            Menu
          </Act>
          <Act as="a" go="/merchant-app/daily-sales" className="on">
            <Icon name="chart" size={23} />
            Reports
          </Act>
          <Act as="a" go="/merchant-app/profile-permissions">
            <Icon name="user" size={23} />
            Me
          </Act>
        </nav>
      </div>
    </>
  );
}

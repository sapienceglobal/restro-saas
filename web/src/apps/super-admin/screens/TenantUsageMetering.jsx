/* Super Admin · Tenant usage metering
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function TenantUsageMetering() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Usage metering</h1>
          <div className="sub">usage_events ingested from all services</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel sm"><option>November 2026</option></select>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Orders metered
            <span className="sq"><Icon name="bag" size={17} /></span>
          </div>
          <div className="v">2.84M</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+9% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            SMS sent
            <span className="sq"><Icon name="msg" size={17} /></span>
          </div>
          <div className="v">612k</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+14% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            API calls
            <span className="sq"><Icon name="code" size={17} /></span>
          </div>
          <div className="v">418M</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+6% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Storage
            <span className="sq"><Icon name="db" size={17} /></span>
          </div>
          <div className="v">38.2 TB</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+3% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Daily orders metered</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 220" role="img" aria-label="Bar chart">
              <line x1="36" x2="634" y1="194" y2="194" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="28" y="198" textAnchor="end">0</text>
              <line x1="36" x2="634" y1="148" y2="148" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="152" textAnchor="end">50k</text>
              <line x1="36" x2="634" y1="102" y2="102" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="106" textAnchor="end">100k</text>
              <line x1="36" x2="634" y1="56" y2="56" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="60" textAnchor="end">150k</text>
              <line x1="36" x2="634" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="14" textAnchor="end">200k</text>
              <rect x="41.980000000000004" y="111.19908000000001" width="19.513684210526314" height="82.80091999999999" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="51.73684210526316" y="214" textAnchor="middle">Nov 1</text>
              <rect x="73.45368421052632" y="88.28464" width="19.513684210526314" height="105.71536" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="83.21052631578948" y="214" textAnchor="middle">Nov 2</text>
              <rect x="104.92736842105263" y="96.36868" width="19.513684210526314" height="97.63132" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="114.6842105263158" y="214" textAnchor="middle">Nov 3</text>
              <rect x="136.40105263157895" y="72.41556" width="19.513684210526314" height="121.58444" rx="6" style={{ fill: "var(--pri)" }} />
              <text x="146.1578947368421" y="214" textAnchor="middle">Nov 4</text>
              <rect x="167.87473684210525" y="94.84884" width="19.513684210526314" height="99.15116" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="177.6315789473684" y="214" textAnchor="middle">Nov 5</text>
              <rect x="199.34842105263158" y="80.59988" width="19.513684210526314" height="113.40012" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="209.10526315789474" y="214" textAnchor="middle">Nov 6</text>
              <rect x="230.82210526315788" y="106.80884" width="19.513684210526314" height="87.19116" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="240.57894736842104" y="214" textAnchor="middle">Nov 7</text>
              <rect x="262.29578947368424" y="97.73212000000001" width="19.513684210526314" height="96.26787999999999" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="272.0526315789474" y="214" textAnchor="middle">Nov 8</text>
              <rect x="293.76947368421054" y="99.31728" width="19.513684210526314" height="94.68272" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="303.5263157894737" y="214" textAnchor="middle">Nov 9</text>
              <rect x="325.24315789473684" y="95.7164" width="19.513684210526314" height="98.2836" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="335" y="214" textAnchor="middle">Nov 10</text>
              <rect x="356.71684210526314" y="94.48636" width="19.513684210526314" height="99.51364" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="366.4736842105263" y="214" textAnchor="middle">Nov 11</text>
              <rect x="388.1905263157895" y="98.389" width="19.513684210526314" height="95.611" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="397.94736842105266" y="214" textAnchor="middle">Nov 12</text>
              <rect x="419.6642105263158" y="83.76744" width="19.513684210526314" height="110.23256" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="429.42105263157896" y="214" textAnchor="middle">Nov 13</text>
              <rect x="451.1378947368421" y="84.30932" width="19.513684210526314" height="109.69068" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="460.89473684210526" y="214" textAnchor="middle">Nov 14</text>
              <rect x="482.6115789473684" y="82.18504000000001" width="19.513684210526314" height="111.81495999999999" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="492.36842105263156" y="214" textAnchor="middle">Nov 15</text>
              <rect x="514.0852631578948" y="89.07492" width="19.513684210526314" height="104.92508" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="523.8421052631579" y="214" textAnchor="middle">Nov 16</text>
              <rect x="545.5589473684211" y="80.34964" width="19.513684210526314" height="113.65036" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="555.3157894736842" y="214" textAnchor="middle">Nov 17</text>
              <rect x="577.0326315789474" y="105.34604" width="19.513684210526314" height="88.65396" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="586.7894736842105" y="214" textAnchor="middle">Nov 18</text>
              <rect x="608.5063157894738" y="95.89395999999999" width="19.513684210526314" height="98.10604000000001" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="618.2631578947369" y="214" textAnchor="middle">Nov 19</text>
            </svg>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Over limit</h3></div></div>
          <div className="card-b">
            <div className="li">
              <span className="av" style={{ background: "#BE3D6B" }}>GB</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Green Bowl Co.</div>
                <div className="s">Orders · 112% of limit</div>
              </div>
              <div className="r"><button className="btn sm"><span>Upsell</span></button></div>
            </div>
            <div className="li">
              <span className="av" style={{ background: "#BE3D6B" }}>BR</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Burger Republic</div>
                <div className="s">SMS · 104% of limit</div>
              </div>
              <div className="r"><button className="btn sm"><span>Upsell</span></button></div>
            </div>
            <div className="li">
              <span className="av" style={{ background: "#2A65AA" }}>SR</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Spice Route</div>
                <div className="s">Locations · 120% of limit</div>
              </div>
              <div className="r"><button className="btn sm"><span>Upsell</span></button></div>
            </div>
            <div className="li">
              <span className="av" style={{ background: "#0E8F8A" }}>TD</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">The Daily Grind</div>
                <div className="s">Staff seats · 101% of limit</div>
              </div>
              <div className="r"><button className="btn sm"><span>Upsell</span></button></div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Tenants</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Tenant</th>
                    <th>Orders</th>
                    <th>SMS</th>
                    <th>API calls</th>
                    <th>Storage</th>
                    <th>Overage</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Saffron & Sage"}</td>
                    <td><div style={{ width: "120px" }}><div className="prog sm"><i style={{ width: "41%" }} /></div></div></td>
                    <td>2,000</td>
                    <td>120,000</td>
                    <td>2.0 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>Bella Napoli</td>
                    <td><div style={{ width: "120px" }}><div className="prog sm"><i style={{ width: "22%" }} /></div></div></td>
                    <td>2,811</td>
                    <td>161,000</td>
                    <td>2.7 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>Tokyo Ramen House</td>
                    <td><div style={{ width: "120px" }}><div className="prog sm"><i style={{ width: "88%" }} /></div></div></td>
                    <td>3,622</td>
                    <td>202,000</td>
                    <td>3.4 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>Green Bowl Co.</td>
                    <td><div style={{ width: "120px" }}><div className="prog bad sm"><i style={{ width: "112%" }} /></div></div></td>
                    <td>4,433</td>
                    <td>243,000</td>
                    <td>4.1 GB</td>
                    <td>$38.00</td>
                  </tr>
                  <tr>
                    <td>Burger Republic</td>
                    <td><div style={{ width: "120px" }}><div className="prog sm"><i style={{ width: "64%" }} /></div></div></td>
                    <td>5,244</td>
                    <td>284,000</td>
                    <td>4.8 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>Spice Route</td>
                    <td><div style={{ width: "120px" }}><div className="prog sm"><i style={{ width: "30%" }} /></div></div></td>
                    <td>6,055</td>
                    <td>325,000</td>
                    <td>5.5 GB</td>
                    <td>—</td>
                  </tr>
                  <tr>
                    <td>The Daily Grind</td>
                    <td><div style={{ width: "120px" }}><div className="prog sm"><i style={{ width: "55%" }} /></div></div></td>
                    <td>6,866</td>
                    <td>366,000</td>
                    <td>6.2 GB</td>
                    <td>—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}

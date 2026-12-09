/* Merchant Admin · POS sales overview
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function PosSalesOverview() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>POS sales</h1>
          <div className="sub">In-store transactions · today</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel">
            <option>Today</option>
            <option>Yesterday</option>
            <option>Last 7 days</option>
          </select>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Gross sales
            <span className="sq"><Icon name="cash" size={17} /></span>
          </div>
          <div className="v">$7,412.00</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+6.2% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Transactions
            <span className="sq"><Icon name="receipt" size={17} /></span>
          </div>
          <div className="v">486</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+4.0% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Voids
            <span className="sq"><Icon name="x" size={17} /></span>
          </div>
          <div className="v">7 · $82</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-12% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Discounts
            <span className="sq"><Icon name="percent" size={17} /></span>
          </div>
          <div className="v">$341.00</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+2.1% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Sales by hour</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 220" role="img" aria-label="Bar chart">
              <line x1="36" x2="634" y1="194" y2="194" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="28" y="198" textAnchor="end">$0</text>
              <line x1="36" x2="634" y1="148" y2="148" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="152" textAnchor="end">$500</text>
              <line x1="36" x2="634" y1="102" y2="102" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="106" textAnchor="end">$1.0k</text>
              <line x1="36" x2="634" y1="56" y2="56" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="60" textAnchor="end">$1.5k</text>
              <line x1="36" x2="634" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="14" textAnchor="end">$2.0k</text>
              <rect x="45.468333333333334" y="182.95999999999998" width="30.89666666666667" height="11.04000000000002" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="60.91666666666667" y="214" textAnchor="middle">9a</text>
              <rect x="95.30166666666666" y="162.72" width="30.89666666666667" height="31.28" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="110.75" y="214" textAnchor="middle">10a</text>
              <rect x="145.135" y="127.76" width="30.89666666666667" height="66.24" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="160.58333333333331" y="214" textAnchor="middle">11a</text>
              <rect x="194.96833333333333" y="79.92" width="30.89666666666667" height="114.08" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="210.41666666666666" y="214" textAnchor="middle">12p</text>
              <rect x="244.80166666666668" y="103.84" width="30.89666666666667" height="90.16" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="260.25" y="214" textAnchor="middle">1p</text>
              <rect x="294.635" y="156.28" width="30.89666666666667" height="37.72" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="310.0833333333333" y="214" textAnchor="middle">2p</text>
              <rect x="344.46833333333336" y="168.24" width="30.89666666666667" height="25.75999999999999" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="359.9166666666667" y="214" textAnchor="middle">3p</text>
              <rect x="394.3016666666667" y="146.16" width="30.89666666666667" height="47.84" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="409.75" y="214" textAnchor="middle">4p</text>
              <rect x="444.135" y="85.44000000000001" width="30.89666666666667" height="108.55999999999999" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="459.5833333333333" y="214" textAnchor="middle">5p</text>
              <rect x="493.96833333333336" y="70.72" width="30.89666666666667" height="123.28" rx="6" style={{ fill: "var(--pri)" }} />
              <text x="509.4166666666667" y="214" textAnchor="middle">6p</text>
              <rect x="543.8016666666666" y="114.88000000000001" width="30.89666666666667" height="79.11999999999999" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="559.25" y="214" textAnchor="middle">7p</text>
              <rect x="593.635" y="155.36" width="30.89666666666667" height="38.639999999999986" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="609.0833333333334" y="214" textAnchor="middle">8p</text>
            </svg>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Tender mix</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
              <svg width="150" height="150" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="60.2 39.8" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="5.2" strokeDasharray="21.2 78.8" strokeDashoffset="-36" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="5.2" strokeDasharray="13.200000000000001 86.8" strokeDashoffset="-58" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#6B4FD3" }} strokeWidth="5.2" strokeDasharray="2.2 97.8" strokeDashoffset="-72" />
                <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                  486
                </text>
                <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>payments</text>
              </svg>
              <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Card</span>
                  <b className="tnum">61%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#9AA4AE", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Cash</span>
                  <b className="tnum">22%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#E9A21B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Wallet (Apple/Google)</span>
                  <b className="tnum">14%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#6B4FD3", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Gift card</span>
                  <b className="tnum">3%</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Registers</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Register</th>
                    <th>Location</th>
                    <th>Cashier</th>
                    <th>Status</th>
                    <th className="num">Sales</th>
                    <th className="num">Txns</th>
                  </tr>
                </thead>
                <tbody>
                  <Act as="tr" go="/merchant-admin/register-shift" className="clickable">
                    <td><b>Register 1</b></td>
                    <td>Downtown</td>
                    <td>Ben Okafor</td>
                    <td><span className="badge ok">Open</span></td>
                    <td className="num">$3,120.00</td>
                    <td className="num">204</td>
                  </Act>
                  <Act as="tr" go="/merchant-admin/register-shift" className="clickable">
                    <td><b>Register 2</b></td>
                    <td>Riverside</td>
                    <td>Ana Torres</td>
                    <td><span className="badge ok">Open</span></td>
                    <td className="num">$2,240.00</td>
                    <td className="num">141</td>
                  </Act>
                  <Act as="tr" go="/merchant-admin/register-shift" className="clickable">
                    <td><b>Kiosk A</b></td>
                    <td>Airport T2</td>
                    <td>—</td>
                    <td><span className="badge bad">Offline</span></td>
                    <td className="num">$1,180.00</td>
                    <td className="num">92</td>
                  </Act>
                  <Act as="tr" go="/merchant-admin/register-shift" className="clickable">
                    <td><b>Register 3</b></td>
                    <td>Airport T2</td>
                    <td>Leo Park</td>
                    <td><span className="badge bad">Closed</span></td>
                    <td className="num">$872.00</td>
                    <td className="num">49</td>
                  </Act>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}

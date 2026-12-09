/* Super Admin · Revenue analytics
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function RevenueAnalytics() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Revenue analytics</h1>
          <div className="sub">SaaS metrics</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel sm">
            <option>Last 12 months</option>
            <option>Last 24 months</option>
          </select>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            ARR
            <span className="sq"><Icon name="trend" size={17} /></span>
          </div>
          <div className="v">$5,790,000</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+38% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            ARPA
            <span className="sq"><Icon name="user" size={17} /></span>
          </div>
          <div className="v">$150.00</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+4.1% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            LTV : CAC
            <span className="sq"><Icon name="target" size={17} /></span>
          </div>
          <div className="v">4.2×</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+0.3 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Gross margin
            <span className="sq"><Icon name="percent" size={17} /></span>
          </div>
          <div className="v">81%</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+1 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>MRR</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 230" role="img" aria-label="Line chart">
              <defs>
                <linearGradient id="gwpi7s" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                  <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                </linearGradient>
              </defs>
              <line x1="38" x2="632" y1="204" y2="204" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="30" y="208" textAnchor="end">$0</text>
              <line x1="38" x2="632" y1="156" y2="156" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="160" textAnchor="end">$250k</text>
              <line x1="38" x2="632" y1="108" y2="108" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="112" textAnchor="end">$500k</text>
              <line x1="38" x2="632" y1="60" y2="60" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="64" textAnchor="end">$750k</text>
              <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="30" y="16" textAnchor="end">$1.0M</text>
              <text x="38" y="224" textAnchor="middle">Dec</text>
              <text x="146" y="224" textAnchor="middle">Feb</text>
              <text x="254" y="224" textAnchor="middle">Apr</text>
              <text x="362" y="224" textAnchor="middle">Jun</text>
              <text x="470" y="224" textAnchor="middle">Aug</text>
              <text x="578" y="224" textAnchor="middle">Oct</text>
              <text x="632" y="224" textAnchor="middle">Nov</text>
              <path d="M38.0,146.4 L38.0,146.4 L92.0,138.2 L146.0,134.7 L200.0,130.5 L254.0,126.8 L308.0,125.2 L362.0,128.3 L416.0,127.8 L470.0,125.4 L524.0,115.8 L578.0,116.0 L632.0,107.6 L632,204 L38,204 Z" fill="url(#gwpi7s)" />
              <polyline points="38.0,146.4 92.0,138.2 146.0,134.7 200.0,130.5 254.0,126.8 308.0,125.2 362.0,128.3 416.0,127.8 470.0,125.4 524.0,115.8 578.0,116.0 632.0,107.6" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
              <circle cx="632" cy="107.60524800000002" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
            </svg>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Transaction fee revenue</h3></div></div>
          <div className="card-b">
            <svg className="chart" viewBox="0 0 640 220" role="img" aria-label="Bar chart">
              <line x1="36" x2="634" y1="194" y2="194" style={{ stroke: "var(--line)" }} strokeDasharray="" />
              <text x="28" y="198" textAnchor="end">$0</text>
              <line x1="36" x2="634" y1="148" y2="148" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="152" textAnchor="end">$25k</text>
              <line x1="36" x2="634" y1="102" y2="102" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="106" textAnchor="end">$50k</text>
              <line x1="36" x2="634" y1="56" y2="56" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="60" textAnchor="end">$75k</text>
              <line x1="36" x2="634" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
              <text x="28" y="14" textAnchor="end">$100k</text>
              <rect x="45.468333333333334" y="120.39816" width="30.89666666666667" height="73.60184" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="60.91666666666667" y="214" textAnchor="middle">Dec</text>
              <rect x="95.30166666666666" y="91.83031999999999" width="30.89666666666667" height="102.16968000000001" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="110.75" y="214" textAnchor="middle">Jan</text>
              <rect x="145.135" y="80.6652" width="30.89666666666667" height="113.3348" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="160.58333333333331" y="214" textAnchor="middle">Feb</text>
              <rect x="194.96833333333333" y="90.48528" width="30.89666666666667" height="103.51472" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="210.41666666666666" y="214" textAnchor="middle">Mar</text>
              <rect x="244.80166666666668" y="81.24848" width="30.89666666666667" height="112.75152" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="260.25" y="214" textAnchor="middle">Apr</text>
              <rect x="294.635" y="101.2364" width="30.89666666666667" height="92.7636" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="310.0833333333333" y="214" textAnchor="middle">May</text>
              <rect x="344.46833333333336" y="102.56671999999999" width="30.89666666666667" height="91.43328000000001" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="359.9166666666667" y="214" textAnchor="middle">Jun</text>
              <rect x="394.3016666666667" y="101.62648" width="30.89666666666667" height="92.37352" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="409.75" y="214" textAnchor="middle">Jul</text>
              <rect x="444.135" y="101.17752" width="30.89666666666667" height="92.82248" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="459.5833333333333" y="214" textAnchor="middle">Aug</text>
              <rect x="493.96833333333336" y="88.50176" width="30.89666666666667" height="105.49824" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="509.4166666666667" y="214" textAnchor="middle">Sep</text>
              <rect x="543.8016666666666" y="72.86176" width="30.89666666666667" height="121.13824" rx="6" style={{ fill: "var(--pri-100)" }} />
              <text x="559.25" y="214" textAnchor="middle">Oct</text>
              <rect x="593.635" y="70.98864" width="30.89666666666667" height="123.01136" rx="6" style={{ fill: "var(--pri)" }} />
              <text x="609.0833333333334" y="214" textAnchor="middle">Nov</text>
            </svg>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Cohort retention (logo)</h3></div></div>
          <div className="card-b">
            <div className="tbl-wrap">
              <table className="tbl compact">
                <thead>
                  <tr>
                    <th>Cohort</th>
                    <th className="text-center">M0</th>
                    <th className="text-center">M1</th>
                    <th className="text-center">M2</th>
                    <th className="text-center">M3</th>
                    <th className="text-center">M4</th>
                    <th className="text-center">M5</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Jun</b></td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.75)" }}>100%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.65)" }}>96%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.55)" }}>92%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.425)" }}>87%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.325)" }}>83%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.225)" }}>79%</td>
                  </tr>
                  <tr>
                    <td><b>Jul</b></td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.725)" }}>99%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.625)" }}>95%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.525)" }}>91%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.425)" }}>87%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.325)" }}>83%</td>
                    <td />
                  </tr>
                  <tr>
                    <td><b>Aug</b></td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.725)" }}>99%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.625)" }}>95%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.5)" }}>90%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.4)" }}>86%</td>
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td><b>Sep</b></td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.7)" }}>98%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.6)" }}>94%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.5)" }}>90%</td>
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td><b>Oct</b></td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.7)" }}>98%</td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.575)" }}>93%</td>
                    <td />
                    <td />
                    <td />
                    <td />
                  </tr>
                  <tr>
                    <td><b>Nov</b></td>
                    <td className="text-center sm text-sm2" style={{ background: "rgba(14,143,138,0.675)" }}>97%</td>
                    <td />
                    <td />
                    <td />
                    <td />
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Revenue by region</h3></div></div>
          <div className="card-b">
            <div className="hbar">
              <span className="trunc text-ink-2">North America</span>
              <div className="prog sm"><i style={{ width: "100%" }} /></div>
              <b className="tnum sm text-sm2">$212,400</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Europe</span>
              <div className="prog sm"><i style={{ width: "66.47834274952919%" }} /></div>
              <b className="tnum sm text-sm2">$141,200</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Asia Pacific</span>
              <div className="prog sm"><i style={{ width: "40.63088512241055%" }} /></div>
              <b className="tnum sm text-sm2">$86,300</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Middle East</span>
              <div className="prog sm"><i style={{ width: "13.22975517890772%" }} /></div>
              <b className="tnum sm text-sm2">$28,100</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">LATAM</span>
              <div className="prog sm"><i style={{ width: "6.732580037664783%" }} /></div>
              <b className="tnum sm text-sm2">$14,300</b>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Super Admin · Global dashboard
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function GlobalDashboard() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Platform overview</h1>
          <div className="sub">All regions · production</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select className="sel sm">
            <option>Last 30 days</option>
            <option>Last 90 days</option>
            <option>Year to date</option>
          </select>
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            MRR
            <span className="sq"><Icon name="trend" size={17} /></span>
          </div>
          <div className="v">$482,300</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+6.8% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Active tenants
            <span className="sq"><Icon name="store" size={17} /></span>
          </div>
          <div className="v">3,214</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+142 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            GMV processed
            <span className="sq"><Icon name="wallet" size={17} /></span>
          </div>
          <div className="v">$18,400,000</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+11.2% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Net revenue retention
            <span className="sq"><Icon name="refresh" size={17} /></span>
          </div>
          <div className="v">112%</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+2 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Logo churn
            <span className="sq"><Icon name="logout" size={17} /></span>
          </div>
          <div className="v">1.4%</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-0.3 pt "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h">
            <div><h3>MRR growth</h3></div>
            <div className="flex items-center gap-2">
              <Choice as="div" item=":scope>button" className="seg" role="tablist">
                <button className="on" role="tab">MRR</button>
                <button role="tab">Tenants</button>
                <button role="tab">GMV</button>
              </Choice>
            </div>
          </div>
          <div className="card-b">
            <div className="legend">
              <span>
                <i style={{ background: "var(--pri)" }} />
                New
              </span>
              <span>
                <i style={{ background: "#9AA4AE" }} />
                Expansion
              </span>
              <span>
                <i style={{ background: "#D9573B" }} />
                Churned
              </span>
            </div>
            <div className="mt-3">
              <svg className="chart" viewBox="0 0 640 220">
                <line x1="36" x2="634" y1="194" y2="194" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                <text x="28" y="198" textAnchor="end">$0</text>
                <line x1="36" x2="634" y1="148" y2="148" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="28" y="152" textAnchor="end">$13k</text>
                <line x1="36" x2="634" y1="102" y2="102" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="28" y="106" textAnchor="end">$25k</text>
                <line x1="36" x2="634" y1="56" y2="56" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="28" y="60" textAnchor="end">$38k</text>
                <line x1="36" x2="634" y1="10" y2="10" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="28" y="14" textAnchor="end">$50k</text>
                <rect x="45.96666666666667" y="127.76" width="29.9" height="64.74" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="45.96666666666667" y="94.64000000000001" width="29.9" height="31.619999999999997" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="45.96666666666667" y="79.92000000000002" width="29.9" height="13.22" rx="3" style={{ fill: "#D9573B" }} />
                <text x="60.91666666666667" y="214" textAnchor="middle">Dec</text>
                <rect x="95.8" y="118.33184" width="29.9" height="74.16816" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="95.8" y="74.15343999999999" width="29.9" height="42.6784" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="95.8" y="52.82047999999999" width="29.9" height="19.83296" rx="3" style={{ fill: "#D9573B" }} />
                <text x="110.75" y="214" textAnchor="middle">Jan</text>
                <rect x="145.63333333333333" y="110.49712" width="29.9" height="82.00288" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="145.63333333333333" y="62.219199999999994" width="29.9" height="46.77792" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="145.63333333333333" y="43.35552" width="29.9" height="17.36368" rx="3" style={{ fill: "#D9573B" }} />
                <text x="160.58333333333331" y="214" textAnchor="middle">Feb</text>
                <rect x="195.46666666666667" y="102.61824" width="29.9" height="89.88176" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="195.46666666666667" y="58.63488" width="29.9" height="42.48336" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="195.46666666666667" y="40.04352" width="29.9" height="17.09136" rx="3" style={{ fill: "#D9573B" }} />
                <text x="210.41666666666666" y="214" textAnchor="middle">Mar</text>
                <rect x="245.3" y="115.68592" width="29.9" height="76.81408" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="245.3" y="68.37584" width="29.9" height="45.81008" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="245.3" y="47.67216" width="29.9" height="19.20368" rx="3" style={{ fill: "#D9573B" }} />
                <text x="260.25" y="214" textAnchor="middle">Apr</text>
                <rect x="295.1333333333333" y="112.488" width="29.9" height="80.012" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="295.1333333333333" y="73.54256000000001" width="29.9" height="37.44544" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="295.1333333333333" y="55.333920000000006" width="29.9" height="16.70864" rx="3" style={{ fill: "#D9573B" }} />
                <text x="310.0833333333333" y="214" textAnchor="middle">May</text>
                <rect x="344.9666666666667" y="120.3264" width="29.9" height="72.1736" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="344.9666666666667" y="82.28256" width="29.9" height="36.54384" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="344.9666666666667" y="66.78976" width="29.9" height="13.9928" rx="3" style={{ fill: "#D9573B" }} />
                <text x="359.9166666666667" y="214" textAnchor="middle">Jun</text>
                <rect x="394.8" y="118.28768" width="29.9" height="74.21232" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="394.8" y="80.2328" width="29.9" height="36.55488" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="394.8" y="63.64704" width="29.9" height="15.08576" rx="3" style={{ fill: "#D9573B" }} />
                <text x="409.75" y="214" textAnchor="middle">Jul</text>
                <rect x="444.6333333333333" y="118.06688" width="29.9" height="74.43312" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="444.6333333333333" y="80.20336" width="29.9" height="36.36352" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="444.6333333333333" y="64.07392" width="29.9" height="14.629439999999999" rx="3" style={{ fill: "#D9573B" }} />
                <text x="459.5833333333333" y="214" textAnchor="middle">Aug</text>
                <rect x="494.4666666666667" y="107.86224" width="29.9" height="84.63776" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="494.4666666666667" y="65.29568" width="29.9" height="41.06656" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="494.4666666666667" y="49.883840000000006" width="29.9" height="13.91184" rx="3" style={{ fill: "#D9573B" }} />
                <text x="509.4166666666667" y="214" textAnchor="middle">Sep</text>
                <rect x="544.3" y="104.62016" width="29.9" height="87.87984" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="544.3" y="56.1656" width="29.9" height="46.95456" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="544.3" y="38.744479999999996" width="29.9" height="15.921119999999998" rx="3" style={{ fill: "#D9573B" }} />
                <text x="559.25" y="214" textAnchor="middle">Oct</text>
                <rect x="594.1333333333333" y="109.62496" width="29.9" height="82.87504" rx="3" style={{ fill: "var(--pri)" }} />
                <rect x="594.1333333333333" y="60.78768" width="29.9" height="47.33728" rx="3" style={{ fill: "#9AA4AE" }} />
                <rect x="594.1333333333333" y="42.04176" width="29.9" height="17.24592" rx="3" style={{ fill: "#D9573B" }} />
                <text x="609.0833333333334" y="214" textAnchor="middle">Nov</text>
              </svg>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Plan mix</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
              <svg width="160" height="160" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="43.38170504044804 56.61829495955196" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="5.2" strokeDasharray="33.73640323584319 66.26359676415682" strokeDashoffset="-19.181705040448037" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="5.2" strokeDasharray="17.494959551960175 82.50504044803982" strokeDashoffset="-53.718108276291225" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#6B4FD3" }} strokeWidth="5.2" strokeDasharray="2.1869321717486 97.81306782825139" strokeDashoffset="-72.0130678282514" />
                <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                  3,214
                </text>
                <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>tenants</text>
              </svg>
              <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Starter</span>
                  <b className="tnum">44%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#9AA4AE", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Growth</span>
                  <b className="tnum">35%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#E9A21B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Professional</span>
                  <b className="tnum">18%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#6B4FD3", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Enterprise</span>
                  <b className="tnum">3%</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>System health</h3></div></div>
          <div className="card-b">
            <Act as="div" go="/super-admin/system-health" className="li clickable">
              <span className="sq ok"><Icon name="activity" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">API p95 latency</div>
                <div className="s">212 ms</div>
              </div>
              <div className="r"><span className="badge ok">Healthy</span></div>
            </Act>
            <Act as="div" go="/super-admin/system-health" className="li clickable">
              <span className="sq ok"><Icon name="activity" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Uptime (30d)</div>
                <div className="s">99.97%</div>
              </div>
              <div className="r"><span className="badge ok">Healthy</span></div>
            </Act>
            <Act as="div" go="/super-admin/system-health" className="li clickable">
              <span className="sq warn"><Icon name="activity" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Webhook delivery</div>
                <div className="s">99.2%</div>
              </div>
              <div className="r"><span className="badge warn">Degraded</span></div>
            </Act>
            <Act as="div" go="/super-admin/system-health" className="li clickable">
              <span className="sq ok"><Icon name="activity" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Job queue lag</div>
                <div className="s">3.1 s</div>
              </div>
              <div className="r"><span className="badge ok">Healthy</span></div>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Billing alerts</h3></div></div>
          <div className="card-b">
            <Act as="div" go="/super-admin/failed-billing-dunning" className="li clickable">
              <span className="av" style={{ background: "#BE3D6B" }}>BR</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Burger Republic</div>
                <div className="s">Card declined · retry 2/4</div>
              </div>
              <div className="r"><span className="badge warn">Past due</span></div>
            </Act>
            <Act as="div" go="/super-admin/failed-billing-dunning" className="li clickable">
              <span className="av" style={{ background: "#B8860B" }}>TL</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Taco Loco</div>
                <div className="s">Suspended after 21 days</div>
              </div>
              <div className="r"><span className="badge bad">Suspended</span></div>
            </Act>
            <Act as="div" go="/super-admin/failed-billing-dunning" className="li clickable">
              <span className="av" style={{ background: "#C2501A" }}>OC</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Ocean Catch</div>
                <div className="s">Invoice disputed</div>
              </div>
              <div className="r"><span className="badge bad">Disputed</span></div>
            </Act>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Recent signups</h3></div></div>
          <div className="card-b">
            <Act as="div" go="/super-admin/tenant-details" className="li clickable">
              <span className="av" style={{ background: "#BE3D6B" }}>GB</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Green Bowl Co.</div>
                <div className="s">Starter · UK · Jun 2026</div>
              </div>
              <div className="r"><span className="badge warn">Trial</span></div>
            </Act>
            <Act as="div" go="/super-admin/tenant-details" className="li clickable">
              <span className="av" style={{ background: "#6B4FD3" }}>LP</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Le Petit Bistro</div>
                <div className="s">Starter · FR · Mar 2026</div>
              </div>
              <div className="r"><span className="badge warn">Trial</span></div>
            </Act>
            <Act as="div" go="/super-admin/tenant-details" className="li clickable">
              <span className="av" style={{ background: "#2A65AA" }}>SR</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Spice Route</div>
                <div className="s">Growth · IN · Aug 2026</div>
              </div>
              <div className="r"><span className="badge ok">Active</span></div>
            </Act>
            <Act as="div" go="/super-admin/tenant-details" className="li clickable">
              <span className="av" style={{ background: "#0E8F8A" }}>TD</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">The Daily Grind</div>
                <div className="s">Starter · AU · Sep 2026</div>
              </div>
              <div className="r"><span className="badge ok">Active</span></div>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

/* Support & Partner · Support dashboard
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function SupportDashboard() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Support desk</h1>
          <div className="sub">Good afternoon, Priya — 14 cases need you today</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New case</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">
            Open cases
            <span className="sq"><Icon name="life" size={17} /></span>
          </div>
          <div className="v">128</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-6% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            First response (median)
            <span className="sq"><Icon name="clock" size={17} /></span>
          </div>
          <div className="v">14 min</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-3 min "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            Resolution time
            <span className="sq"><Icon name="checkc" size={17} /></span>
          </div>
          <div className="v">6.2 h</div>
          <div className="d down">
            <Icon name="chevD" size={14} />
            {"-0.8 h "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">
            CSAT
            <span className="sq"><Icon name="smile" size={17} /></span>
          </div>
          <div className="v">4.7</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+0.1 "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Inbound volume</h3></div></div>
          <div className="card-b">
            <div className="legend">
              <span>
                <i style={{ background: "var(--pri)" }} />
                Created
              </span>
              <span>
                <i style={{ background: "#9AA4AE" }} />
                Resolved
              </span>
            </div>
            <div className="mt-3">
              <svg className="chart" viewBox="0 0 640 210" role="img" aria-label="Line chart">
                <defs>
                  <linearGradient id="gdsvbr" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                    <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                  </linearGradient>
                </defs>
                <line x1="38" x2="632" y1="184" y2="184" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                <text x="30" y="188" textAnchor="end">0</text>
                <line x1="38" x2="632" y1="141" y2="141" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="145" textAnchor="end">50</text>
                <line x1="38" x2="632" y1="98" y2="98" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="102" textAnchor="end">100</text>
                <line x1="38" x2="632" y1="55" y2="55" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="59" textAnchor="end">150</text>
                <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                <text x="30" y="16" textAnchor="end">200</text>
                <text x="38" y="204" textAnchor="middle">Nov 6</text>
                <text x="129.3846153846154" y="204" textAnchor="middle">Nov 8</text>
                <text x="220.76923076923077" y="204" textAnchor="middle">Nov 10</text>
                <text x="312.15384615384613" y="204" textAnchor="middle">Nov 12</text>
                <text x="403.53846153846155" y="204" textAnchor="middle">Nov 14</text>
                <text x="494.9230769230769" y="204" textAnchor="middle">Nov 16</text>
                <text x="586.3076923076923" y="204" textAnchor="middle">Nov 18</text>
                <text x="632" y="204" textAnchor="middle">Nov 19</text>
                <path d="M38.0,132.4 L38.0,132.4 L83.7,120.4 L129.4,111.8 L175.1,102.3 L220.8,122.9 L266.5,121.2 L312.2,134.1 L357.8,133.3 L403.5,135.8 L449.2,122.9 L494.9,120.4 L540.6,129.8 L586.3,110.9 L632.0,120.4 L632,184 L38,184 Z" fill="url(#gdsvbr)" />
                <polyline points="38.0,132.4 83.7,120.4 129.4,111.8 175.1,102.3 220.8,122.9 266.5,121.2 312.2,134.1 357.8,133.3 403.5,135.8 449.2,122.9 494.9,120.4 540.6,129.8 586.3,110.9 632.0,120.4" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                <polyline points="38.0,136.7 83.7,113.5 129.4,115.2 175.1,110.0 220.8,124.7 266.5,128.1 312.2,135.0 357.8,144.4 403.5,146.2 449.2,132.4 494.9,134.1 540.6,132.4 586.3,108.3 632.0,122.1" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="5 5" />
                <circle cx="632" cy="120.36" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
              </svg>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>By category</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
              <svg width="150" height="150" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="33.2 66.8" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#9AA4AE" }} strokeWidth="5.2" strokeDasharray="17.2 82.8" strokeDashoffset="-9" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#E9A21B" }} strokeWidth="5.2" strokeDasharray="15.2 84.8" strokeDashoffset="-27" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#6B4FD3" }} strokeWidth="5.2" strokeDasharray="13.200000000000001 86.8" strokeDashoffset="-43" />
                <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "#D9573B" }} strokeWidth="5.2" strokeDasharray="17.2 82.8" strokeDashoffset="-57" />
                <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                  128
                </text>
                <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>open</text>
              </svg>
              <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">How-to</span>
                  <b className="tnum">34%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#9AA4AE", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Billing</span>
                  <b className="tnum">18%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#E9A21B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Integrations</span>
                  <b className="tnum">16%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#6B4FD3", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Hardware / KDS</span>
                  <b className="tnum">14%</b>
                </div>
                <div className="flex items-center gap-2 sm text-sm2">
                  <i className="dot" style={{ background: "#D9573B", width: "10px", height: "10px", borderRadius: "3px" }} />
                  <span className="f1 flex-1 min-w-0 text-ink-2">Bugs</span>
                  <b className="tnum">18%</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>My queue</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Case</th>
                    <th>Subject</th>
                    <th>Priority</th>
                    <th>Assignee</th>
                    <th>SLA</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <Act as="tr" go="/support-partner/case-detail" className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48812</b></td>
                    <td>
                      <div>
                        <div className="b font-b sm text-sm2">Menu sync to Uber Eats failing</div>
                        <div className="xs text-xs2 m text-ink-3">{"Saffron & Sage · Integrations"}</div>
                      </div>
                    </td>
                    <td><span className="badge bad">High</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#C2501A" }}>PS</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Priya Shah</div></div>
                      </div>
                    </td>
                    <td><span className="sm text-sm2">1h 12m</span></td>
                    <td><span className="badge warn">In progress</span></td>
                  </Act>
                  <Act as="tr" go="/support-partner/case-detail" className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48807</b></td>
                    <td>
                      <div>
                        <div className="b font-b sm text-sm2">Charged twice for November</div>
                        <div className="xs text-xs2 m text-ink-3">Burger Republic · Billing</div>
                      </div>
                    </td>
                    <td><span className="badge info">Medium</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#2A65AA" }}>AK</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Ahmed Karim</div></div>
                      </div>
                    </td>
                    <td><span className="sm text-sm2">5h 02m</span></td>
                    <td><span className="badge warn">Pending</span></td>
                  </Act>
                  <Act as="tr" go="/support-partner/case-detail" className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48799</b></td>
                    <td>
                      <div>
                        <div className="b font-b sm text-sm2">KDS screens disconnecting at peak</div>
                        <div className="xs text-xs2 m text-ink-3">Tokyo Ramen House · KDS</div>
                      </div>
                    </td>
                    <td><span className="badge bad">Urgent</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#5A6470" }}>JP</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Jin Park</div></div>
                      </div>
                    </td>
                    <td><span className="bad-t b font-b">Breached</span></td>
                    <td><span className="badge info">Escalated</span></td>
                  </Act>
                  <Act as="tr" go="/support-partner/case-detail" className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48795</b></td>
                    <td>
                      <div>
                        <div className="b font-b sm text-sm2">How to set up happy hour pricing?</div>
                        <div className="xs text-xs2 m text-ink-3">Spice Route · How-to</div>
                      </div>
                    </td>
                    <td><span className="badge">Low</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Tom Reyes</div></div>
                      </div>
                    </td>
                    <td><span className="sm text-sm2">1d 4h</span></td>
                    <td><span className="badge warn">Waiting</span></td>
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

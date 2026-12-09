/* Super Admin · Support cases
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function SupportCases() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Support cases</h1>
          <div className="sub">Escalated to platform</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" go="/support-partner" className="btn">
            <Icon name="arrowUR" size={17} />
            <span>Open support desk</span>
          </Act>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">Open</div>
          <div className="v">128</div>
        </div>
        <div className="card kpi">
          <div className="l">
            Breaching SLA
            <span className="sq"><Icon name="alert" size={17} /></span>
          </div>
          <div className="v">6</div>
        </div>
        <div className="card kpi">
          <div className="l">Avg. first response</div>
          <div className="v">14 min</div>
        </div>
        <div className="card kpi">
          <div className="l">CSAT</div>
          <div className="v">4.7 / 5</div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Case</th>
                    <th>Tenant</th>
                    <th>Subject</th>
                    <th>Priority</th>
                    <th>Assignee</th>
                    <th>SLA</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48812</b></td>
                    <td>{"Saffron & Sage"}</td>
                    <td>Menu sync to Uber Eats failing</td>
                    <td><span className="badge bad">High</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#2E8B57" }}>PS</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Priya S.</div></div>
                      </div>
                    </td>
                    <td><span className="sm text-sm2">1h 12m left</span></td>
                    <td><span className="badge warn">In progress</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48807</b></td>
                    <td>Burger Republic</td>
                    <td>Billing dispute</td>
                    <td><span className="badge info">Medium</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#0E8F8A" }}>AK</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Ahmed K.</div></div>
                      </div>
                    </td>
                    <td><span className="sm text-sm2">5h left</span></td>
                    <td><span className="badge warn">Pending</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48799</b></td>
                    <td>Tokyo Ramen House</td>
                    <td>KDS disconnects</td>
                    <td><span className="badge bad">Urgent</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#5A6470" }}>JP</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Jin P.</div></div>
                      </div>
                    </td>
                    <td><span className="bad-t b font-b">Breached</span></td>
                    <td><span className="badge info">Escalated</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">#48790</b></td>
                    <td>Green Bowl Co.</td>
                    <td>Domain not verifying</td>
                    <td><span className="badge">Low</span></td>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Tom R.</div></div>
                      </div>
                    </td>
                    <td><span className="sm text-sm2">2 days</span></td>
                    <td><span className="badge warn">Waiting</span></td>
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

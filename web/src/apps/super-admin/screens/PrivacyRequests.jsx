/* Super Admin · Privacy requests
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function PrivacyRequests() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Privacy requests</h1>
          <div className="sub">Data subject requests (access, export, deletion)</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Log request</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">Open</div>
          <div className="v">9</div>
        </div>
        <div className="card kpi">
          <div className="l">
            {"Due in < 7 days"}
            <span className="sq"><Icon name="alert" size={17} /></span>
          </div>
          <div className="v">2</div>
        </div>
        <div className="card kpi">
          <div className="l">Completed (30d)</div>
          <div className="v">64</div>
        </div>
        <div className="card kpi">
          <div className="l">Avg. completion</div>
          <div className="v">3.2 days</div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Request</th>
                    <th>Subject</th>
                    <th>Tenant</th>
                    <th>Type</th>
                    <th>Received</th>
                    <th>Due</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">DSR-1192</b></td>
                    <td>j.doe@example.com</td>
                    <td>Bella Napoli</td>
                    <td><span className="tag">Deletion</span></td>
                    <td>Nov 10</td>
                    <td>Dec 10</td>
                    <td><span className="badge warn">In progress</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">DSR-1191</b></td>
                    <td>+44 7700 900123</td>
                    <td>Green Bowl Co.</td>
                    <td><span className="tag">Export</span></td>
                    <td>Nov 9</td>
                    <td>Dec 9</td>
                    <td><span className="badge ok">Completed</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">DSR-1188</b></td>
                    <td>m.ross@example.com</td>
                    <td>{"Saffron & Sage"}</td>
                    <td><span className="tag">Access</span></td>
                    <td>Oct 24</td>
                    <td>Nov 23</td>
                    <td><span className="badge warn">Pending</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">DSR-1185</b></td>
                    <td>Platform user</td>
                    <td>—</td>
                    <td><span className="tag">Rectification</span></td>
                    <td>Oct 20</td>
                    <td>Nov 19</td>
                    <td><span className="badge bad">Overdue</span></td>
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

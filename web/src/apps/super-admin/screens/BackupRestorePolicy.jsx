/* Super Admin · Backup / restore policy
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function BackupRestorePolicy() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"Backup & restore"}</h1>
          <div className="sub">Targets: RPO 15 min · RTO 4 h</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="play" size={17} />
            <span>Start restore drill</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">Last full backup</div>
          <div className="v">02:00 UTC</div>
        </div>
        <div className="card kpi">
          <div className="l">PITR window</div>
          <div className="v">35 days</div>
        </div>
        <div className="card kpi">
          <div className="l">
            Last restore drill
            <span className="sq"><Icon name="checkc" size={17} /></span>
          </div>
          <div className="v">Oct 28 · 2h 41m</div>
        </div>
        <div className="card kpi">
          <div className="l">Replication lag</div>
          <div className="v">1.8 s</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Policy</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Continuous WAL archiving</div>
                <div className="d">Point-in-time recovery</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Daily snapshots</div>
                <div className="d">Retained 35 days, cross-region copy</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Monthly archive</div>
                <div className="d">Retained 7 years (object lock)</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Object storage versioning</div>
                <div className="d">Menu images, receipts</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Restore drills</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Scope</th>
                    <th>Duration</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Oct 28</td>
                    <td>Full region failover</td>
                    <td>2h 41m</td>
                    <td><span className="badge ok">Passed</span></td>
                  </tr>
                  <tr>
                    <td>Sep 30</td>
                    <td>Single tenant PITR</td>
                    <td>18m</td>
                    <td><span className="badge ok">Passed</span></td>
                  </tr>
                  <tr>
                    <td>Aug 26</td>
                    <td>Full region failover</td>
                    <td>4h 12m</td>
                    <td><span className="badge bad">Failed</span></td>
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

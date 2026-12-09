/* Super Admin · Data retention
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function DataRetention() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Data retention</h1>
          <div className="sub">Policy by data class — enforced by nightly jobs</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Data class</th>
                  <th>Examples</th>
                  <th>Retention</th>
                  <th>After expiry</th>
                  <th>Legal basis</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>{"Orders & payments"}</b></td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">orders, payments, refunds</span></td>
                  <td><select className="sel sm" defaultValue="7 years"><option>7 years</option></select></td>
                  <td>Archive (cold)</td>
                  <td><span className="sm text-sm2 m text-ink-3">Tax law</span></td>
                </tr>
                <tr>
                  <td><b>Audit events</b></td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">audit_events</span></td>
                  <td><select className="sel sm" defaultValue="7 years"><option>7 years</option></select></td>
                  <td>Archive</td>
                  <td><span className="sm text-sm2 m text-ink-3">Legitimate interest</span></td>
                </tr>
                <tr>
                  <td><b>Customer PII</b></td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">customers, addresses</span></td>
                  <td>
                    <select className="sel sm" defaultValue="Until deletion request"><option>Until deletion request</option></select>
                  </td>
                  <td>Anonymize</td>
                  <td><span className="sm text-sm2 m text-ink-3">Consent / contract</span></td>
                </tr>
                <tr>
                  <td><b>Marketing events</b></td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">opens, clicks</span></td>
                  <td><select className="sel sm" defaultValue="24 months"><option>24 months</option></select></td>
                  <td>Delete</td>
                  <td><span className="sm text-sm2 m text-ink-3">Consent</span></td>
                </tr>
                <tr>
                  <td><b>Logs</b></td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">{"app & access logs (PII redacted)"}</span></td>
                  <td><select className="sel sm" defaultValue="30 days"><option>30 days</option></select></td>
                  <td>Delete</td>
                  <td><span className="sm text-sm2 m text-ink-3">Security</span></td>
                </tr>
                <tr>
                  <td><b>Cancelled tenants</b></td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">all tenant data</span></td>
                  <td><select className="sel sm" defaultValue="90 days"><option>90 days</option></select></td>
                  <td>Purge</td>
                  <td><span className="sm text-sm2 m text-ink-3">Contract</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

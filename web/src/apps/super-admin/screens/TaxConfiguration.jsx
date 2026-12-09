/* Super Admin · Tax configuration
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function TaxConfiguration() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Tax configuration</h1>
          <div className="sub">Platform subscription taxes · tenant tax engines</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add jurisdiction</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Jurisdiction</th>
                    <th>Tax</th>
                    <th className="num">Rate</th>
                    <th>Mode</th>
                    <th>Registration</th>
                    <th>Engine</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>United States (varies)</b></td>
                    <td>Sales tax</td>
                    <td className="num">0–10.25%</td>
                    <td><span className="tag">Exclusive</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">Nexus in 14 states</span></td>
                    <td>Avalara</td>
                  </tr>
                  <tr>
                    <td><b>European Union</b></td>
                    <td>VAT (OSS)</td>
                    <td className="num">17–27%</td>
                    <td><span className="tag">Inclusive</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">IE OSS-88231</span></td>
                    <td>Built-in</td>
                  </tr>
                  <tr>
                    <td><b>United Kingdom</b></td>
                    <td>VAT</td>
                    <td className="num">20%</td>
                    <td><span className="tag">Inclusive</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">GB 123 4567 89</span></td>
                    <td>Built-in</td>
                  </tr>
                  <tr>
                    <td><b>India</b></td>
                    <td>GST</td>
                    <td className="num">18%</td>
                    <td><span className="tag">Exclusive</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">27AABCS1429B1Z</span></td>
                    <td>Built-in</td>
                  </tr>
                  <tr>
                    <td><b>Australia</b></td>
                    <td>GST</td>
                    <td className="num">10%</td>
                    <td><span className="tag">Inclusive</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">ABN 51 824 753 556</span></td>
                    <td>Built-in</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Tenant tax rules</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Allow tenant tax-inclusive pricing</div></div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Fiscal receipts (e-invoicing)</div>
                <div className="d">IT, PT, IN, MX — via provider</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Reverse charge for B2B (EU)</div></div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="alert warn">
              <Icon name="alert" size={18} />
              <div className="f1 flex-1 min-w-0">
                <b>Open decision</b>
                Fiscal requirements per launch country require legal review.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

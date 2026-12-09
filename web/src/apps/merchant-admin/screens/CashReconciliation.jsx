/* Merchant Admin · Cash reconciliation
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function CashReconciliation() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Close shift · Register 1</h1>
          <div className="sub">Count the drawer — blind count hides expected totals from cashier</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn ghost"><span>Save draft</span></button>
          <Act as="button" toast="Shift closed · report emailed" className="btn primary">
            <Icon name="check" size={17} />
            <span>Submit count</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card flush">
          <div className="card-h"><div><h3>Denomination count</h3></div></div>
          <div className="card-b flush">
            <TableX>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Denomination</th>
                      <th>Count</th>
                      <th className="num">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>$100</b></td>
                      <td><Qty n={4} /></td>
                      <td className="num">$400.00</td>
                    </tr>
                    <tr>
                      <td><b>$50</b></td>
                      <td><Qty n={6} /></td>
                      <td className="num">$300.00</td>
                    </tr>
                    <tr>
                      <td><b>$20</b></td>
                      <td><Qty n={18} /></td>
                      <td className="num">$360.00</td>
                    </tr>
                    <tr>
                      <td><b>$10</b></td>
                      <td><Qty n={14} /></td>
                      <td className="num">$140.00</td>
                    </tr>
                    <tr>
                      <td><b>$5</b></td>
                      <td><Qty n={11} /></td>
                      <td className="num">$55.00</td>
                    </tr>
                    <tr>
                      <td><b>$1</b></td>
                      <td><Qty n={37} /></td>
                      <td className="num">$37.00</td>
                    </tr>
                    <tr>
                      <td><b>25¢</b></td>
                      <td><Qty n={28} /></td>
                      <td className="num">$7.00</td>
                    </tr>
                    <tr>
                      <td><b>10¢</b></td>
                      <td><Qty n={15} /></td>
                      <td className="num">$1.50</td>
                    </tr>
                    <tr>
                      <td><b>5¢</b></td>
                      <td><Qty n={9} /></td>
                      <td className="num">$0.45</td>
                    </tr>
                    <tr>
                      <td><b>1¢</b></td>
                      <td><Qty n={22} /></td>
                      <td className="num">$0.22</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TableX>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Variance</h3></div></div>
            <div className="card-b">
              <div className="sumrow">
                <span className="text-ink-2">Counted</span>
                <b>$1,301.17</b>
              </div>
              <div className="sumrow">
                <span className="text-ink-2">Expected</span>
                <b>$1,342.50</b>
              </div>
              <div className="sumrow tot">
                <span>Variance</span>
                <span className="bad-t">-$41.33</span>
              </div>
              <div className="mt-3">
                <div className="alert warn">
                  <Icon name="alert" size={18} />
                  <div className="f1 flex-1 min-w-0">
                    <b>Variance above $5 tolerance</b>
                    Manager approval required to close with variance.
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <div className="field">
                  <label>Explanation</label>
                  <textarea className="ta" rows="3" placeholder="Required for variances over $5" />
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Approval</h3></div></div>
            <div className="card-b">
              <div className="field">
                <label>Manager PIN</label>
                <input className="inp" type="password" placeholder="••••" defaultValue="" />
              </div>
              <div className="mt-3"><button className="btn dark btn-block"><span>{"Approve & close"}</span></button></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

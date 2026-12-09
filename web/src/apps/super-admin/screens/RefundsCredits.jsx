/* Super Admin · Refunds / credits
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function RefundsCredits() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0"><h1>{"Refunds & credits"}</h1></div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Issue credit</span>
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
                    <th>Tenant</th>
                    <th>Type</th>
                    <th className="num">Amount</th>
                    <th>Reason</th>
                    <th>Requested by</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Ocean Catch</b></td>
                    <td><span className="tag">Refund</span></td>
                    <td className="num">$499.00</td>
                    <td>Double charge</td>
                    <td>Ahmed K.</td>
                    <td><span className="badge warn">Pending</span></td>
                  </tr>
                  <tr>
                    <td><b>Spice Route</b></td>
                    <td><span className="tag">Credit</span></td>
                    <td className="num">$50.00</td>
                    <td>Outage SLA credit</td>
                    <td>System</td>
                    <td><span className="badge ok">Approved</span></td>
                  </tr>
                  <tr>
                    <td><b>Green Bowl Co.</b></td>
                    <td><span className="tag">Refund</span></td>
                    <td className="num">$49.00</td>
                    <td>Cancelled within 7 days</td>
                    <td>Priya S.</td>
                    <td><span className="badge ok">Approved</span></td>
                  </tr>
                  <tr>
                    <td><b>Urban Bakehouse</b></td>
                    <td><span className="tag">Credit</span></td>
                    <td className="num">$600.00</td>
                    <td>Contract adjustment</td>
                    <td>Finance</td>
                    <td><span className="badge warn">Pending</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Issue credit</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Tenant</label>
                <div className="inp-ic">
                  <Icon name="search" size={17} />
                  <input className="inp" placeholder="" defaultValue="Ocean Catch" />
                </div>
              </div>
              <div className="field">
                <label>Type</label>
                <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
                  <button className="on" role="tab">Account credit</button>
                  <button role="tab">Refund to card</button>
                </Choice>
              </div>
              <div className="field">
                <label>Amount</label>
                <div className="inp-g">
                  <span className="pre">$</span>
                  <input className="inp" placeholder="" defaultValue="499.00" />
                </div>
              </div>
              <div className="field">
                <label>Reason</label>
                <select className="sel">
                  <option>Double charge</option>
                  <option>SLA credit</option>
                  <option>Goodwill</option>
                  <option>Contract adjustment</option>
                </select>
              </div>
              <div className="alert warn">
                <Icon name="alert" size={18} />
                <div className="f1 flex-1 min-w-0">
                  <b>Approval required</b>
                  Refunds over $250 require Finance approval (2-person rule).
                </div>
              </div>
              <button className="btn primary btn-block"><span>Submit for approval</span></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

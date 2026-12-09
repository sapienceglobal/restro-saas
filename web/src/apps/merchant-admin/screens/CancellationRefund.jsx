/* Merchant Admin · Cancellation / refund
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function CancellationRefund() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Orders
            <Icon name="chevR" size={12} />
            #SR-10487
            <Icon name="chevR" size={12} />
            Refund
          </div>
          <h1>Refund order #SR-10487</h1>
          <div className="sub">Partial refund · requires approval above $25</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="flex flex-col gap-4">
          <div className="card flush">
            <div className="card-h"><div><h3>Select items</h3></div></div>
            <div className="card-b flush">
              <TableX>
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th />
                        <th>Item</th>
                        <th className="num">Qty</th>
                        <th className="num">Paid</th>
                        <th className="num">Refund</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <label className="ck">
                            <input type="checkbox" defaultChecked />
                            <span />
                          </label>
                        </td>
                        <td>Butter Chicken Bowl</td>
                        <td className="num">1</td>
                        <td className="num">$16.00</td>
                        <td className="num"><b>$16.00</b></td>
                      </tr>
                      <tr>
                        <td>
                          <label className="ck">
                            <input type="checkbox" />
                            <span />
                          </label>
                        </td>
                        <td>Tacos al Pastor</td>
                        <td className="num">2</td>
                        <td className="num">$24.00</td>
                        <td className="num">—</td>
                      </tr>
                      <tr>
                        <td>
                          <label className="ck">
                            <input type="checkbox" defaultChecked />
                            <span />
                          </label>
                        </td>
                        <td>Iced Matcha Latte</td>
                        <td className="num">1</td>
                        <td className="num">$5.50</td>
                        <td className="num"><b>$5.50</b></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TableX>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Reason</h3></div></div>
            <div className="card-b">
              <Choice as="div" item=":scope>.opt" className="opts grid-cols-2 mob:grid-cols-1 grid gap-4">
                <div className="opt"><div className="sm text-sm2 b font-b">Item missing</div></div>
                <div className="opt"><div className="sm text-sm2 b font-b">Wrong item</div></div>
                <div className="opt on"><div className="sm text-sm2 b font-b">Quality issue</div></div>
                <div className="opt"><div className="sm text-sm2 b font-b">Late delivery</div></div>
                <div className="opt"><div className="sm text-sm2 b font-b">Customer cancelled</div></div>
                <div className="opt"><div className="sm text-sm2 b font-b">Other</div></div>
              </Choice>
              <div className="mt-3">
                <div className="field">
                  <label>Internal note</label>
                  <textarea className="ta" rows="3" placeholder="Visible to staff only" defaultValue="Customer reported cold bowl, photo attached." />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Summary</h3></div></div>
            <div className="card-b">
              <div className="sumrow">
                <span className="text-ink-2">Items</span>
                <span>$21.50</span>
              </div>
              <div className="sumrow">
                <span className="text-ink-2">Tax</span>
                <span>$1.85</span>
              </div>
              <div className="sumrow">
                <span className="text-ink-2">Delivery fee</span>
                <span>$0.00</span>
              </div>
              <div className="sumrow tot">
                <span>Refund total</span>
                <span>$23.35</span>
              </div>
              <div className="mt-3">
                <div className="field">
                  <label>Refund to</label>
                  <select className="sel">
                    <option>Original payment (Visa •• 4242)</option>
                    <option>Store credit / wallet</option>
                    <option>Cash</option>
                  </select>
                </div>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Notify customer</div>
                  <div className="d">Email + push</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Restock items</div></div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
          <div className="alert info">
            <Icon name="info" size={18} />
            <div className="f1 flex-1 min-w-0">
              <b>Policy check passed</b>
              Within 24h window · under $25 auto-approval for Shift Manager.
            </div>
          </div>
          <Act as="button" toast="Refund submitted to payment provider" className="btn primary lg btn-block">
            <Icon name="undo" size={17} />
            <span>Issue refund $23.35</span>
          </Act>
          <div className="card">
            <div className="card-h"><div><h3>Approval chain</h3></div></div>
            <div className="card-b">
              <div className="tl">
                <div className="tl-i done">
                  <div className="flex items-center justify-between gap-2">
                    <div className="tt">Requested by Ana Torres</div>
                    <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">1:10 PM</div>
                  </div>
                  <div className="td">Shift Manager</div>
                </div>
                <div className="tl-i done">
                  <div className="flex items-center justify-between gap-2"><div className="tt">Auto-approved by policy</div></div>
                  <div className="td">{"Rule: < $25, < 24h"}</div>
                </div>
                <div className="tl-i now">
                  <div className="flex items-center justify-between gap-2"><div className="tt">Gateway refund</div></div>
                  <div className="td">Pending</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

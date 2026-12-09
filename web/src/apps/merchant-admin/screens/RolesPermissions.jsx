/* Merchant Admin · Roles / permissions
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function RolesPermissions() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"Roles & permissions"}</h1>
          <div className="sub">Least-privilege by default · changes are audited</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New role</span>
          </button>
        </div>
      </div>
      <div className="card flush">
        <div className="card-b flush">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Permission</th>
                  <th className="text-center">Owner</th>
                  <th className="text-center">Manager</th>
                  <th className="text-center">Shift Mgr</th>
                  <th className="text-center">Cashier</th>
                  <th className="text-center">Chef</th>
                  <th className="text-center">Accountant</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan="7" style={{ background: "var(--surface-2)" }} className="xs uppercase tracking-[.06em] b m text-ink-3">
                    Orders
                  </td>
                </tr>
                <tr>
                  <td>View orders</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="View orders for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View orders for Manager" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View orders for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View orders for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View orders for Chef" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View orders for Accountant" /></td>
                </tr>
                <tr>
                  <td>Accept / reject</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Accept / reject for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Accept / reject for Manager" /></td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Accept / reject for Shift Mgr" />
                  </td>
                  <td className="text-center"><input type="checkbox" aria-label="Accept / reject for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Accept / reject for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Accept / reject for Accountant" /></td>
                </tr>
                <tr>
                  <td>Refund ≤ $25</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Refund ≤ $25 for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Refund ≤ $25 for Manager" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Refund ≤ $25 for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund ≤ $25 for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund ≤ $25 for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund ≤ $25 for Accountant" /></td>
                </tr>
                <tr>
                  <td>{"Refund > $25"}</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Refund > $25 for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Refund > $25 for Manager" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund > $25 for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund > $25 for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund > $25 for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Refund > $25 for Accountant" /></td>
                </tr>
                <tr>
                  <td colSpan="7" style={{ background: "var(--surface-2)" }} className="xs uppercase tracking-[.06em] b m text-ink-3">
                    Menu
                  </td>
                </tr>
                <tr>
                  <td>{"Edit items & prices"}</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Edit items & prices for Owner" />
                  </td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Edit items & prices for Manager" />
                  </td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit items & prices for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit items & prices for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit items & prices for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit items & prices for Accountant" /></td>
                </tr>
                <tr>
                  <td>Mark unavailable</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Mark unavailable for Owner" />
                  </td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Mark unavailable for Manager" />
                  </td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Mark unavailable for Shift Mgr" />
                  </td>
                  <td className="text-center"><input type="checkbox" aria-label="Mark unavailable for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Mark unavailable for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Mark unavailable for Accountant" /></td>
                </tr>
                <tr>
                  <td colSpan="7" style={{ background: "var(--surface-2)" }} className="xs uppercase tracking-[.06em] b m text-ink-3">
                    POS
                  </td>
                </tr>
                <tr>
                  <td>Open / close register</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Open / close register for Owner" />
                  </td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Open / close register for Manager" />
                  </td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Open / close register for Shift Mgr" />
                  </td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Open / close register for Cashier" />
                  </td>
                  <td className="text-center"><input type="checkbox" aria-label="Open / close register for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Open / close register for Accountant" /></td>
                </tr>
                <tr>
                  <td>Apply discounts</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Apply discounts for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Apply discounts for Manager" /></td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Apply discounts for Shift Mgr" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Apply discounts for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Apply discounts for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Apply discounts for Accountant" /></td>
                </tr>
                <tr>
                  <td>Void items</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Void items for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Void items for Manager" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Void items for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Void items for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Void items for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Void items for Accountant" /></td>
                </tr>
                <tr>
                  <td colSpan="7" style={{ background: "var(--surface-2)" }} className="xs uppercase tracking-[.06em] b m text-ink-3">
                    Finance
                  </td>
                </tr>
                <tr>
                  <td>View reports</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="View reports for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View reports for Manager" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View reports for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="View reports for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="View reports for Chef" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="View reports for Accountant" /></td>
                </tr>
                <tr>
                  <td>Export data</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Export data for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Export data for Manager" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Export data for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Export data for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Export data for Chef" /></td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Export data for Accountant" /></td>
                </tr>
                <tr>
                  <td>{"Billing & subscription"}</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Billing & subscription for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" aria-label="Billing & subscription for Manager" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Billing & subscription for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Billing & subscription for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Billing & subscription for Chef" /></td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked aria-label="Billing & subscription for Accountant" />
                  </td>
                </tr>
                <tr>
                  <td colSpan="7" style={{ background: "var(--surface-2)" }} className="xs uppercase tracking-[.06em] b m text-ink-3">
                    Team
                  </td>
                </tr>
                <tr>
                  <td>Invite staff</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Invite staff for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" defaultChecked aria-label="Invite staff for Manager" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Invite staff for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Invite staff for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Invite staff for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Invite staff for Accountant" /></td>
                </tr>
                <tr>
                  <td>Edit roles</td>
                  <td className="text-center">
                    <input type="checkbox" defaultChecked disabled aria-label="Edit roles for Owner" />
                  </td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit roles for Manager" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit roles for Shift Mgr" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit roles for Cashier" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit roles for Chef" /></td>
                  <td className="text-center"><input type="checkbox" aria-label="Edit roles for Accountant" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Approval thresholds</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Refund requires manager above</div></div>
              <div className="inp-g" style={{ width: "120px" }}>
                <span className="pre">$</span>
                <input className="inp" placeholder="" defaultValue="25" />
              </div>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Discount requires PIN above</div></div>
              <div className="inp-g" style={{ width: "120px" }}>
                <input className="inp" placeholder="" defaultValue="15" />
                <span className="suf">%</span>
              </div>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Cash variance tolerance</div></div>
              <div className="inp-g" style={{ width: "120px" }}>
                <span className="pre">$</span>
                <input className="inp" placeholder="" defaultValue="5" />
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Security</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">{"Require MFA for Owner & Manager"}</div></div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Branch-scoped access</div>
                <div className="d">Staff only see assigned locations</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Session timeout</div></div>
              <select className="sel sm" defaultValue="1 hour">
                <option>30 min</option>
                <option>1 hour</option>
                <option>8 hours</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

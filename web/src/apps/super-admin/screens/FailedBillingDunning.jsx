/* Super Admin · Failed billing / dunning
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function FailedBillingDunning() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Dunning</h1>
          <div className="sub">42 tenants in recovery · $26,330 at risk</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="sliders" size={17} />
            <span>Dunning settings</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card kpi">
          <div className="l">Retrying</div>
          <div className="v">18</div>
          <div className="prog warn sm"><i style={{ width: "18%" }} /></div>
        </div>
        <div className="card kpi">
          <div className="l">Grace period</div>
          <div className="v">14</div>
          <div className="prog info sm"><i style={{ width: "14%" }} /></div>
        </div>
        <div className="card kpi">
          <div className="l">Suspended</div>
          <div className="v">7</div>
          <div className="prog bad sm"><i style={{ width: "7%" }} /></div>
        </div>
        <div className="card kpi">
          <div className="l">Recovered (30d)</div>
          <div className="v">61</div>
          <div className="prog ok sm"><i style={{ width: "61%" }} /></div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Tenant</th>
                    <th>Amount</th>
                    <th>Reason</th>
                    <th>Attempt</th>
                    <th>Next action</th>
                    <th>Stage</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Burger Republic</b></td>
                    <td>$499.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">card_declined</span></td>
                    <td>2 / 4</td>
                    <td>Retry Nov 21</td>
                    <td><span className="badge warn">Retrying</span></td>
                    <td><Act as="button" toast="Payment retry queued" className="btn sm"><span>Retry now</span></Act></td>
                  </tr>
                  <tr>
                    <td><b>Taco Loco</b></td>
                    <td>$199.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">insufficient_funds</span></td>
                    <td>4 / 4</td>
                    <td>Suspended Nov 9</td>
                    <td><span className="badge bad">Suspended</span></td>
                    <td><Act as="button" toast="Payment retry queued" className="btn sm"><span>Retry now</span></Act></td>
                  </tr>
                  <tr>
                    <td><b>Dragon Wok</b></td>
                    <td>$199.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">expired_card</span></td>
                    <td>1 / 4</td>
                    <td>Email reminder</td>
                    <td><span className="badge warn">Retrying</span></td>
                    <td><Act as="button" toast="Payment retry queued" className="btn sm"><span>Retry now</span></Act></td>
                  </tr>
                  <tr>
                    <td><b>Le Petit Bistro</b></td>
                    <td>$49.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">authentication_required</span></td>
                    <td>3 / 4</td>
                    <td>Grace ends Nov 26</td>
                    <td><span className="badge warn">Grace period</span></td>
                    <td><Act as="button" toast="Payment retry queued" className="btn sm"><span>Retry now</span></Act></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Dunning schedule</h3></div></div>
          <div className="card-b">
            <div className="tl">
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2"><div className="tt">Day 0 · Payment fails</div></div>
                <div className="td">Email + in-app banner</div>
              </div>
              <div className="tl-i done">
                <div className="flex items-center justify-between gap-2"><div className="tt">Day 3 · Retry #2</div></div>
                <div className="td">Smart retry at local morning</div>
              </div>
              <div className="tl-i now">
                <div className="flex items-center justify-between gap-2"><div className="tt">Day 7 · Retry #3</div></div>
                <div className="td">SMS to owner</div>
              </div>
              <div className="tl-i">
                <div className="flex items-center justify-between gap-2"><div className="tt">Day 14 · Grace period</div></div>
                <div className="td">Feature-limited (no new campaigns)</div>
              </div>
              <div className="tl-i">
                <div className="flex items-center justify-between gap-2"><div className="tt">Day 21 · Suspend</div></div>
                <div className="td">Read-only, storefront closed</div>
              </div>
              <div className="tl-i">
                <div className="flex items-center justify-between gap-2"><div className="tt">Day 90 · Cancel</div></div>
                <div className="td">Data retained per policy</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

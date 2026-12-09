/* Super Admin · Coupons / trials
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function CouponsTrials() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0"><h1>{"Coupons & trials"}</h1></div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New coupon</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Default trial</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Trial length</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="14" />
                  <span className="suf">days</span>
                </div>
              </div>
              <div className="field">
                <label>Trial plan</label>
                <select className="sel">
                  <option>Growth</option>
                  <option>Professional</option>
                </select>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Require card upfront</div></div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0"><div className="t">Auto-convert at end</div></div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="kpis" style={{ gridTemplateColumns: "1fr" }}>
          <div className="card kpi">
            <div className="l">Active trials</div>
            <div className="v">412</div>
          </div>
          <div className="card kpi">
            <div className="l">Trial → paid</div>
            <div className="v">31.4%</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+2.2 pt "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Trial funnel</h3></div></div>
          <div className="card-b">
            <div className="hbar">
              <span className="trunc text-ink-2">Started</span>
              <div className="prog sm"><i style={{ width: "100%" }} /></div>
              <b className="tnum sm text-sm2">1320</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Menu created</span>
              <div className="prog sm"><i style={{ width: "74.24242424242425%" }} /></div>
              <b className="tnum sm text-sm2">980</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">First order</span>
              <div className="prog sm"><i style={{ width: "46.36363636363636%" }} /></div>
              <b className="tnum sm text-sm2">612</b>
            </div>
            <div className="hbar">
              <span className="trunc text-ink-2">Converted</span>
              <div className="prog sm"><i style={{ width: "31.363636363636367%" }} /></div>
              <b className="tnum sm text-sm2">414</b>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Coupons</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Discount</th>
                    <th>Duration</th>
                    <th>Applies to</th>
                    <th className="num">Redeemed</th>
                    <th>Expires</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">LAUNCH50</span></td>
                    <td>50% off</td>
                    <td>3 months</td>
                    <td>Growth, Pro</td>
                    <td className="num">214</td>
                    <td>Dec 31</td>
                    <td><span className="badge ok">Active</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">PARTNER20</span></td>
                    <td>20% off</td>
                    <td>Forever</td>
                    <td>All plans</td>
                    <td className="num">88</td>
                    <td>—</td>
                    <td><span className="badge ok">Active</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">BFCM26</span></td>
                    <td>2 months free</td>
                    <td>Once</td>
                    <td>Yearly plans</td>
                    <td className="num">0</td>
                    <td>Dec 2</td>
                    <td><span className="badge warn">Scheduled</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">SUMMER</span></td>
                    <td>30% off</td>
                    <td>1 month</td>
                    <td>Starter</td>
                    <td className="num">391</td>
                    <td>Aug 31</td>
                    <td><span className="badge bad">Expired</span></td>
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

/* Merchant Admin · Register / shift
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function RegisterShift() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Register 1 · Shift #4471</h1>
          <div className="sub">Downtown · opened 8:52 AM by Ben Okafor</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="cash" size={17} />
            <span>Pay in/out</span>
          </button>
          <Act as="button" go="/merchant-admin/cash-reconciliation" className="btn primary"><span>Close shift</span></Act>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">Opening float</div>
          <div className="v">$200.00</div>
        </div>
        <div className="card kpi">
          <div className="l">Cash sales</div>
          <div className="v">$1,184.50</div>
        </div>
        <div className="card kpi">
          <div className="l">Card sales</div>
          <div className="v">$1,935.20</div>
        </div>
        <div className="card kpi">
          <div className="l">Expected in drawer</div>
          <div className="v">$1,342.50</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Cash movements</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Type</th>
                    <th>By</th>
                    <th>Reason</th>
                    <th className="num">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>8:52 AM</td>
                    <td><span className="tag">Opening float</span></td>
                    <td>Ben Okafor</td>
                    <td>—</td>
                    <td className="num"><b>$200.00</b></td>
                  </tr>
                  <tr>
                    <td>11:30 AM</td>
                    <td><span className="tag">Pay out</span></td>
                    <td>Ben Okafor</td>
                    <td>Ice delivery</td>
                    <td className="num"><b className="bad-t">-$42.00</b></td>
                  </tr>
                  <tr>
                    <td>1:15 PM</td>
                    <td><span className="tag">Drop to safe</span></td>
                    <td>Jordan Blake</td>
                    <td>Over limit</td>
                    <td className="num"><b className="bad-t">-$500.00</b></td>
                  </tr>
                  <tr>
                    <td>2:02 PM</td>
                    <td><span className="tag">Pay in</span></td>
                    <td>Ben Okafor</td>
                    <td>Change from bank</td>
                    <td className="num"><b>$100.00</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Shift summary</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>Duration</dt>
              <dd>5h 18m</dd>
              <dt>Transactions</dt>
              <dd>204</dd>
              <dt>Refunds</dt>
              <dd>2 · $31.00</dd>
              <dt>Voids</dt>
              <dd>3 · $27.50</dd>
              <dt>No-sale opens</dt>
              <dd>4</dd>
              <dt>Tips (card)</dt>
              <dd>$212.40</dd>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}

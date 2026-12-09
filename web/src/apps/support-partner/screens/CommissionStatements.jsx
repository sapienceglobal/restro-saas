/* Support & Partner · Commission statements
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function CommissionStatements() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Commission statements</h1>
          <div className="sub">Paid monthly, net 30</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="sliders" size={17} />
            <span>Payout settings</span>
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
                    <th>Statement</th>
                    <th>Period</th>
                    <th>Tenants</th>
                    <th className="num">Revenue</th>
                    <th className="num">Commission</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">CS-2026-11</b></td>
                    <td>Nov 2026</td>
                    <td>48</td>
                    <td className="num">$9,840</td>
                    <td className="num"><b>$1,968</b></td>
                    <td><span className="badge warn">Pending</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">CS-2026-10</b></td>
                    <td>Oct 2026</td>
                    <td>45</td>
                    <td className="num">$9,120</td>
                    <td className="num"><b>$1,824</b></td>
                    <td><span className="badge ok">Paid</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">CS-2026-09</b></td>
                    <td>Sep 2026</td>
                    <td>41</td>
                    <td className="num">$8,310</td>
                    <td className="num"><b>$1,662</b></td>
                    <td><span className="badge ok">Paid</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">CS-2026-08</b></td>
                    <td>Aug 2026</td>
                    <td>38</td>
                    <td className="num">$7,620</td>
                    <td className="num"><b>$1,524</b></td>
                    <td><span className="badge ok">Paid</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Payout account</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>Method</dt>
              <dd>Bank transfer</dd>
              <dt>Account</dt>
              <dd>•••• 4410</dd>
              <dt>Tax form</dt>
              <dd>W-9 on file ✓</dd>
              <dt>Next payout</dt>
              <dd>Dec 30, 2026</dd>
            </dl>
            <div className="mt-3"><button className="btn sm"><span>Update</span></button></div>
          </div>
        </div>
      </div>
    </>
  );
}

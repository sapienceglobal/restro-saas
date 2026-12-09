/* Super Admin · Regional settings
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function RegionalSettings() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Regional settings</h1>
          <div className="sub">Countries enabled for signup</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add region</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Country</th>
                  <th>Currency</th>
                  <th>Languages</th>
                  <th>Data region</th>
                  <th>Payments</th>
                  <th>SMS</th>
                  <th>Signup</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b>United States</b></td>
                  <td>USD</td>
                  <td>EN, ES</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">us-west-2</span></td>
                  <td>Stripe</td>
                  <td>Twilio</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b>United Kingdom</b></td>
                  <td>GBP</td>
                  <td>EN</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">eu-west-2</span></td>
                  <td>Stripe</td>
                  <td>Twilio</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b>Germany</b></td>
                  <td>EUR</td>
                  <td>DE, EN</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">eu-central-1</span></td>
                  <td>Adyen</td>
                  <td>MessageBird</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b>India</b></td>
                  <td>INR</td>
                  <td>EN, HI</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">ap-south-1</span></td>
                  <td>Razorpay</td>
                  <td>Gupshup (DLT)</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b>Japan</b></td>
                  <td>JPY</td>
                  <td>JA, EN</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">ap-northeast-1</span></td>
                  <td>Stripe</td>
                  <td>Twilio</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b>Brazil</b></td>
                  <td>BRL</td>
                  <td>PT</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">sa-east-1</span></td>
                  <td>Mercado Pago</td>
                  <td>Zenvia</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

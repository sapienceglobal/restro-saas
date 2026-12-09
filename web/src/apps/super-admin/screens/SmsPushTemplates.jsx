/* Super Admin · SMS / push templates
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function SmsPushTemplates() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"SMS & push templates"}</h1>
          <div className="sub">Default templates tenants can override</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New template</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Template</th>
                  <th>Channel</th>
                  <th>Message</th>
                  <th>Chars</th>
                  <th>Overridable</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">order.accepted</b></td>
                  <td><span className="tag">Push</span></td>
                  <td><span className="sm text-sm2">{"{{restaurant}} accepted your order 🎉 Ready in ~{{eta}} min"}</span></td>
                  <td>52</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">order.out_for_delivery</b></td>
                  <td><span className="tag">SMS</span></td>
                  <td><span className="sm text-sm2">{"{{rider}} is on the way with your order. Track: {{link}}"}</span></td>
                  <td>61</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">otp.login</b></td>
                  <td><span className="tag">SMS</span></td>
                  <td><span className="sm text-sm2">{"Your code is {{code}}. Expires in 5 min. Never share it."}</span></td>
                  <td>54</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">reservation.reminder</b></td>
                  <td><span className="tag">SMS</span></td>
                  <td><span className="sm text-sm2">{"Reminder: table for {{party}} at {{time}} today."}</span></td>
                  <td>48</td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Push preview</h3></div></div>
          <div className="card-b">
            <div style={{ background: "linear-gradient(135deg,#334,#556)", borderRadius: "18px", padding: "16px" }}>
              <div style={{ background: "rgba(255,255,255,.88)", borderRadius: "14px", padding: "12px" }} className="flex items-center gap-2.5 top items-start">
                <span className="logo" style={{ width: "28px", height: "28px", fontSize: "12px", background: "#C2501A" }}>S</span>
                <div>
                  <div className="xs b">{"SAFFRON & SAGE · now"}</div>
                  <div className="sm text-sm2 b font-b">Order accepted 🎉</div>
                  <div className="sm text-sm2">{"Saffron & Sage accepted your order. Ready in ~25 min."}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>SMS sender IDs</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>US</dt>
              <dd>Toll-free +1 833 555 0110</dd>
              <dt>UK</dt>
              <dd>Alphanumeric “SAPIENCE”</dd>
              <dt>IN</dt>
              <dd>DLT registered “SAPRST”</dd>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}

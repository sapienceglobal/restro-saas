/* Merchant Admin · Campaigns
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function Campaigns() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Campaigns</h1>
          <div className="sub">Email, SMS and push to segments</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New campaign</span>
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
                    <th>Campaign</th>
                    <th>Channel</th>
                    <th>Audience</th>
                    <th>Sent</th>
                    <th>Open / CTR</th>
                    <th className="num">Revenue</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>We miss you — 15% off</b></td>
                    <td><span className="tag">Email</span></td>
                    <td>At risk</td>
                    <td>1,102</td>
                    <td>38% / 6.1%</td>
                    <td className="num">$3,240</td>
                    <td><span className="badge info">Sent</span></td>
                  </tr>
                  <tr>
                    <td><b>Ramen Thursday</b></td>
                    <td><span className="tag">Push</span></td>
                    <td>Ramen lovers</td>
                    <td>4,820</td>
                    <td>—/ 9.4%</td>
                    <td className="num">$5,120</td>
                    <td><span className="badge info">Sent</span></td>
                  </tr>
                  <tr>
                    <td><b>Holiday catering</b></td>
                    <td><span className="tag">Email</span></td>
                    <td>All opted-in</td>
                    <td>—</td>
                    <td>—</td>
                    <td className="num">$0</td>
                    <td><span className="badge warn">Scheduled</span></td>
                  </tr>
                  <tr>
                    <td><b>Lunch flash deal</b></td>
                    <td><span className="tag">SMS</span></td>
                    <td>Lunch crowd</td>
                    <td>2,210</td>
                    <td>— / 12%</td>
                    <td className="num">$4,410</td>
                    <td><span className="badge info">Sent</span></td>
                  </tr>
                  <tr>
                    <td><b>New winter menu</b></td>
                    <td><span className="tag">Email + Push</span></td>
                    <td>All</td>
                    <td>—</td>
                    <td>—</td>
                    <td className="num">$0</td>
                    <td><span className="badge warn">Draft</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Composer preview</h3></div></div>
          <div className="card-b">
            <div className="mock">
              <div className="mock-bar">
                <i />
                <i />
                <i />
              </div>
              <div className="p-4">
                <div className="xs text-xs2 m text-ink-3">{"From: Saffron & Sage"}</div>
                <div className="b font-b">We miss you, Aisha 🧡</div>
                <div className="ph mt-3" style={{ "--h1": "#FFC97A", "--h2": "#C2501A", height: "120px", fontSize: "56px" }}>
                  <span>🍛</span>
                </div>
                <p className="sm text-sm2 mt-3">
                  {"It’s been a while! Here’s "}
                  <b>15% off</b>
                  {" your next order — valid 7 days."}
                </p>
                <div className="mt-3">
                  <span className="btn sm" style={{ background: "#C2501A", color: "#fff", border: "0" }}>Order now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

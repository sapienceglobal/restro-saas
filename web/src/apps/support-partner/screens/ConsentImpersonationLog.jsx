/* Support & Partner · Consent / impersonation log
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function ConsentImpersonationLog() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"Consent & impersonation log"}</h1>
          <div className="sub">Immutable record of delegated sessions</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Session</th>
                  <th>Agent</th>
                  <th>Tenant</th>
                  <th>Scope</th>
                  <th>Consent</th>
                  <th>Duration</th>
                  <th>Actions taken</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2">ses_91a</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#C2501A" }}>PS</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Priya Shah</div></div>
                    </div>
                  </td>
                  <td>{"Saffron & Sage"}</td>
                  <td><span className="tag">Read-only</span></td>
                  <td><span className="sm text-sm2">Owner · 10:31</span></td>
                  <td>24 min</td>
                  <td>18 views</td>
                  <td>
                    <button className="btn sm">
                      <Icon name="play" size={15} />
                      <span>Replay</span>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2">ses_919</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>LF</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Lena Fischer</div></div>
                    </div>
                  </td>
                  <td>Urban Bakehouse</td>
                  <td><span className="tag">Read-only</span></td>
                  <td><span className="sm text-sm2">2-person (break-glass)</span></td>
                  <td>42 min</td>
                  <td>61 views</td>
                  <td>
                    <button className="btn sm">
                      <Icon name="play" size={15} />
                      <span>Replay</span>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2">ses_915</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Tom Reyes</div></div>
                    </div>
                  </td>
                  <td>Green Bowl Co.</td>
                  <td><span className="tag">Write: Menu</span></td>
                  <td><span className="sm text-sm2">Owner · Nov 17</span></td>
                  <td>55 min</td>
                  <td>12 edits</td>
                  <td>
                    <button className="btn sm">
                      <Icon name="play" size={15} />
                      <span>Replay</span>
                    </button>
                  </td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2">ses_910</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>AK</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Ahmed Karim</div></div>
                    </div>
                  </td>
                  <td>Burger Republic</td>
                  <td><span className="tag">Read: Billing</span></td>
                  <td><span className="sm text-sm2">Owner · Nov 15</span></td>
                  <td>9 min</td>
                  <td>4 views</td>
                  <td>
                    <button className="btn sm">
                      <Icon name="play" size={15} />
                      <span>Replay</span>
                    </button>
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

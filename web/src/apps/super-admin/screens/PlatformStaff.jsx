/* Super Admin · Platform staff
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function PlatformStaff() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Platform staff</h1>
          <div className="sub">64 internal users · SSO via Okta</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Invite</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Team</th>
                  <th>Platform role</th>
                  <th>MFA</th>
                  <th>Last login</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>LF</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Lena Fischer</div>
                        <div className="s trunc">lena@sapience.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Engineering</td>
                  <td><span className="tag">Super Admin</span></td>
                  <td><span className="badge ok">Hardware key</span></td>
                  <td>Now</td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>AK</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Ahmed Karim</div>
                        <div className="s trunc">ahmed@sapience.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Finance</td>
                  <td><span className="tag">Billing Admin</span></td>
                  <td><span className="badge ok">Hardware key</span></td>
                  <td>1 h ago</td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#C2501A" }}>PS</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Priya Shah</div>
                        <div className="s trunc">priya@sapience.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Support</td>
                  <td><span className="tag">Support L2</span></td>
                  <td><span className="badge ok">Hardware key</span></td>
                  <td>10 min ago</td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Tom Reyes</div>
                        <div className="s trunc">tom@sapience.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Onboarding</td>
                  <td><span className="tag">Support L1</span></td>
                  <td><span className="badge ok">Hardware key</span></td>
                  <td>Yesterday</td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#5A6470" }}>JP</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Jin Park</div>
                        <div className="s trunc">jin@sapience.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Security</td>
                  <td><span className="tag">Security Admin</span></td>
                  <td><span className="badge ok">Hardware key</span></td>
                  <td>3 h ago</td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>CW</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Clara Wood</div>
                        <div className="s trunc">clara@sapience.io</div>
                      </div>
                    </div>
                  </td>
                  <td>Sales</td>
                  <td><span className="tag">Read-only</span></td>
                  <td><span className="badge ok">Hardware key</span></td>
                  <td>12 days ago</td>
                  <td><span className="badge warn">Pending</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

/* Support & Partner · Partner team access
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function PartnerTeamAccess() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Team access</h1>
          <div className="sub">Who in your agency can access client tenants</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Invite teammate</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Role</th>
                  <th>Tenant access</th>
                  <th>MFA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#6B4FD3" }}>RC</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Rui Costa</div></div>
                    </div>
                  </td>
                  <td><span className="tag">Partner Admin</span></td>
                  <td>All 48</td>
                  <td><span className="badge ok">On</span></td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>AL</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Ana Lima</div></div>
                    </div>
                  </td>
                  <td><span className="tag">Onboarding specialist</span></td>
                  <td>12 tenants</td>
                  <td><span className="badge ok">On</span></td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>MS</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Mark Steel</div></div>
                    </div>
                  </td>
                  <td><span className="tag">Designer</span></td>
                  <td>Theme editor only · 20</td>
                  <td><span className="badge ok">On</span></td>
                  <td><span className="badge ok">Active</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#C2501A" }}>SK</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Sara Kent</div></div>
                    </div>
                  </td>
                  <td><span className="tag">Billing</span></td>
                  <td>Commission only</td>
                  <td><span className="badge bad">Off</span></td>
                  <td><span className="badge warn">Invited</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

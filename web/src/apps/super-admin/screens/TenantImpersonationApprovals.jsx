/* Super Admin · Tenant impersonation approvals
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function TenantImpersonationApprovals() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Impersonation approvals</h1>
          <div className="sub">Delegated access requires tenant consent or 2-person approval</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="shield" size={17} />
            <span>Policy</span>
          </button>
        </div>
      </div>
      <div className="alert info">
        <Icon name="info" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Break-glass policy</b>
          Sessions are time-boxed (max 60 min), read-only by default, watermark the UI and are fully recorded in the audit log.
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Pending requests</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Requested by</th>
                    <th>Tenant</th>
                    <th>Reason</th>
                    <th>Scope</th>
                    <th>Duration</th>
                    <th>Consent</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#2E8B57" }}>PS</span>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Priya S.</div>
                          <div className="s trunc">Support L2</div>
                        </div>
                      </div>
                    </td>
                    <td>{"Saffron & Sage"}</td>
                    <td><span className="sm text-sm2">Case #48812 — menu sync failing</span></td>
                    <td><span className="tag">Read-only</span></td>
                    <td>30 min</td>
                    <td><span className="badge ok">Approved</span></td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <Act as="button" toast="Request denied" className="btn sm danger"><span>Deny</span></Act>
                        <Act as="button" toast="Approved · session link sent" className="btn sm primary"><span>Approve</span></Act>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Tom R.</div>
                          <div className="s trunc">Onboarding</div>
                        </div>
                      </div>
                    </td>
                    <td>Green Bowl Co.</td>
                    <td><span className="sm text-sm2">Assist with go-live checklist</span></td>
                    <td><span className="tag">Read + write: Menu</span></td>
                    <td>60 min</td>
                    <td><span className="badge warn">Pending</span></td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <Act as="button" toast="Request denied" className="btn sm danger"><span>Deny</span></Act>
                        <Act as="button" toast="Approved · session link sent" className="btn sm primary"><span>Approve</span></Act>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#0E8F8A" }}>AK</span>
                        <div className="f1 flex-1 min-w-0">
                          <div className="t trunc">Ahmed K.</div>
                          <div className="s trunc">Billing</div>
                        </div>
                      </div>
                    </td>
                    <td>Burger Republic</td>
                    <td><span className="sm text-sm2">Dunning dispute investigation</span></td>
                    <td><span className="tag">Read-only: Billing</span></td>
                    <td>20 min</td>
                    <td><span className="badge ok">Approved</span></td>
                    <td>
                      <div className="flex items-center gap-1.5">
                        <Act as="button" toast="Request denied" className="btn sm danger"><span>Deny</span></Act>
                        <Act as="button" toast="Approved · session link sent" className="btn sm primary"><span>Approve</span></Act>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Active sessions</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Agent</th>
                    <th>Tenant</th>
                    <th>Started</th>
                    <th>Expires</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#B8860B" }}>LF</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Lena F.</div></div>
                      </div>
                    </td>
                    <td>Urban Bakehouse</td>
                    <td>10:42 AM</td>
                    <td>
                      <span className="badge info">Running</span>
                      {" in 18 min"}
                    </td>
                    <td><button className="btn sm danger"><span>Terminate</span></button></td>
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

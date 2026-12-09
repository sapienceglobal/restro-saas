/* Super Admin · Audit logs
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function AuditLogs() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Audit logs</h1>
          <div className="sub">Immutable · retained 7 years</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search actor, action, target…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Tenants</button>
            <button className="chip">Billing</button>
            <button className="chip">Security</button>
            <button className="chip">Access</button>
          </Choice>
          <div className="ml-auto flex items-center gap-2 flex-wrap">
            <button className="btn sm">
              <Icon name="filter" size={15} />
              <span>Filters</span>
            </button>
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
          </div>
        </div>
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Time (UTC)</th>
                  <th>Actor</th>
                  <th>Action</th>
                  <th>Target</th>
                  <th>IP</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">11:42:08</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>LF</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Lena F.</div></div>
                    </div>
                  </td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm b font-b">tenant.impersonation.started</span></td>
                  <td>Urban Bakehouse</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm m text-ink-3">81.2.69.142</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="chevR" size={15} /></button></td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">11:30:51</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>AK</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Ahmed K.</div></div>
                    </div>
                  </td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm b font-b">refund.requested</span></td>
                  <td>Ocean Catch · $499</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm m text-ink-3">10.0.4.17</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="chevR" size={15} /></button></td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">11:02:13</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>S</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">System</div></div>
                    </div>
                  </td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm b font-b">tenant.suspended</span></td>
                  <td>Taco Loco</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm m text-ink-3">—</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="chevR" size={15} /></button></td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">10:58:40</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>PS</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Priya S.</div></div>
                    </div>
                  </td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm b font-b">entitlement.override</span></td>
                  <td>Spice Route · inventory</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm m text-ink-3">10.0.4.22</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="chevR" size={15} /></button></td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">10:12:02</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#5A6470" }}>JP</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Jin P.</div></div>
                    </div>
                  </td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm b font-b">api_key.rotated</span></td>
                  <td>Billing service</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm m text-ink-3">10.0.2.9</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="chevR" size={15} /></button></td>
                </tr>
                <tr>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm">09:44:31</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2E8B57" }}>MP</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Maya Patel</div></div>
                    </div>
                  </td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm b font-b">role.updated</span></td>
                  <td>{"Saffron & Sage · Shift Mgr"}</td>
                  <td><span className="font-[family-name:var(--mono)] text-sm2 sm m text-ink-3">73.15.8.201</span></td>
                  <td><button className="btn sm ghost icon"><Icon name="chevR" size={15} /></button></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="pager">
            <span>Showing 1–6 of 128,440</span>
            <div className="flex items-center gap-1.5">
              <button className="btn sm icon" aria-label="Previous"><Icon name="chevL" size={15} /></button>
              <button className="btn sm icon" aria-label="Next"><Icon name="chevR" size={15} /></button>
            </div>
          </div>
        </TableX>
      </div>
    </>
  );
}

/* Merchant Admin · Reservations
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function Reservations() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Reservations</h1>
          <div className="sub">Thursday, November 19 · 28 bookings · 96 covers</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className="btn-group">
            <button className="btn icon"><Icon name="chevL" size={17} /></button>
            <button className="btn"><span>Today</span></button>
            <button className="btn icon"><Icon name="chevR" size={17} /></button>
          </div>
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New reservation</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="card-b">
          <div style={{ overflow: "auto" }}>
            <div style={{ minWidth: "720px" }}>
              <div className="flex items-center xs m text-ink-3 b" style={{ paddingLeft: "80px" }}>
                <div className="f1 flex-1 min-w-0">5:00 PM</div>
                <div className="f1 flex-1 min-w-0">5:30 PM</div>
                <div className="f1 flex-1 min-w-0">6:00 PM</div>
                <div className="f1 flex-1 min-w-0">6:30 PM</div>
                <div className="f1 flex-1 min-w-0">7:00 PM</div>
                <div className="f1 flex-1 min-w-0">7:30 PM</div>
                <div className="f1 flex-1 min-w-0">8:00 PM</div>
                <div className="f1 flex-1 min-w-0">8:30 PM</div>
                <div className="f1 flex-1 min-w-0">9:00 PM</div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T1</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "0%", width: "21.62222222222222%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Patel ×4
                  </div>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "55.55555555555556%", width: "32.73333333333333%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Haddad ×3
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T2</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "11.11111111111111%", width: "32.73333333333333%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Nguyen ×2
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T3</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "22.22222222222222%", width: "21.62222222222222%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Rossi ×6
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T4</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "44.44444444444444%", width: "32.73333333333333%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Kim ×2
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T5</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "0%", width: "21.62222222222222%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Brooks ×4
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T6</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "55.55555555555556%", width: "32.73333333333333%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Lee ×8
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "46px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "80px" }} className="sm text-sm2 b font-b">T7</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%" }}>
                  <div style={{ position: "absolute", top: "7px", bottom: "7px", left: "33.33333333333333%", width: "21.62222222222222%", background: "var(--pri-50)", borderLeft: "3px solid var(--pri)", borderRadius: "6px", padding: "4px 8px", fontSize: "12px", fontWeight: "600", color: "var(--pri-700)" }}>
                    Silva ×2
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Upcoming</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Time</th>
                    <th>Party</th>
                    <th>Table</th>
                    <th>Notes</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#2E8B57" }}>MP</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Maya Patel</div></div>
                      </div>
                    </td>
                    <td>5:00 PM</td>
                    <td>4</td>
                    <td>T1</td>
                    <td><span className="sm text-sm2 m text-ink-3">Anniversary 🎉</span></td>
                    <td><span className="badge info">Confirmed</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#2E8B57" }}>TN</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Tom Nguyen</div></div>
                      </div>
                    </td>
                    <td>5:30 PM</td>
                    <td>2</td>
                    <td>T2</td>
                    <td><span className="sm text-sm2 m text-ink-3">—</span></td>
                    <td><span className="badge info">Confirmed</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#2A65AA" }}>GR</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Giulia Rossi</div></div>
                      </div>
                    </td>
                    <td>6:00 PM</td>
                    <td>6</td>
                    <td>T3</td>
                    <td><span className="sm text-sm2 m text-ink-3">High chair</span></td>
                    <td><span className="badge warn">Pending</span></td>
                  </tr>
                  <tr>
                    <td>
                      <div className="cell">
                        <span className="av" style={{ background: "#0E8F8A" }}>EB</span>
                        <div className="f1 flex-1 min-w-0"><div className="t trunc">Ethan Brooks</div></div>
                      </div>
                    </td>
                    <td>5:00 PM</td>
                    <td>4</td>
                    <td>T5</td>
                    <td><span className="sm text-sm2 m text-ink-3">Allergy: nuts</span></td>
                    <td><span className="badge info">Seated</span></td>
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

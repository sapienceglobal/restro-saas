/* Support & Partner · Tenant case list
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function TenantCaseList() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Cases</h1>
          <div className="sub">All tenant cases</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New case</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search case, tenant, keyword…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">New</button>
            <button className="chip">Mine</button>
            <button className="chip">Escalated</button>
            <button className="chip">Waiting on tenant</button>
          </Choice>
          <div className="ml-auto flex items-center gap-2 flex-wrap">
            <button className="btn sm">
              <Icon name="filter" size={15} />
              <span>Filters</span>
            </button>
          </div>
        </div>
        <TableX>
          <div className="bulk">
            <b data-count>0</b>
            {" selected"}
            <span className="f1 flex-1 min-w-0" />
            <button className="btn sm"><span>Assign</span></button>
            <button className="btn sm"><span>Change priority</span></button>
            <button className="btn sm"><span>Merge</span></button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                  <th>Case</th>
                  <th>Subject</th>
                  <th>Priority</th>
                  <th>Assignee</th>
                  <th>SLA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <Act as="tr" go="/support-partner/case-detail" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">#48812</b></td>
                  <td>
                    <div>
                      <div className="b font-b sm text-sm2">Menu sync to Uber Eats failing</div>
                      <div className="xs text-xs2 m text-ink-3">{"Saffron & Sage · Integrations"}</div>
                    </div>
                  </td>
                  <td><span className="badge bad">High</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#C2501A" }}>PS</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Priya Shah</div></div>
                    </div>
                  </td>
                  <td><span className="sm text-sm2">1h 12m</span></td>
                  <td><span className="badge warn">In progress</span></td>
                </Act>
                <Act as="tr" go="/support-partner/case-detail" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">#48807</b></td>
                  <td>
                    <div>
                      <div className="b font-b sm text-sm2">Charged twice for November</div>
                      <div className="xs text-xs2 m text-ink-3">Burger Republic · Billing</div>
                    </div>
                  </td>
                  <td><span className="badge info">Medium</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>AK</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Ahmed Karim</div></div>
                    </div>
                  </td>
                  <td><span className="sm text-sm2">5h 02m</span></td>
                  <td><span className="badge warn">Pending</span></td>
                </Act>
                <Act as="tr" go="/support-partner/case-detail" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">#48799</b></td>
                  <td>
                    <div>
                      <div className="b font-b sm text-sm2">KDS screens disconnecting at peak</div>
                      <div className="xs text-xs2 m text-ink-3">Tokyo Ramen House · KDS</div>
                    </div>
                  </td>
                  <td><span className="badge bad">Urgent</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#5A6470" }}>JP</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Jin Park</div></div>
                    </div>
                  </td>
                  <td><span className="bad-t b font-b">Breached</span></td>
                  <td><span className="badge info">Escalated</span></td>
                </Act>
                <Act as="tr" go="/support-partner/case-detail" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">#48795</b></td>
                  <td>
                    <div>
                      <div className="b font-b sm text-sm2">How to set up happy hour pricing?</div>
                      <div className="xs text-xs2 m text-ink-3">Spice Route · How-to</div>
                    </div>
                  </td>
                  <td><span className="badge">Low</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Tom Reyes</div></div>
                    </div>
                  </td>
                  <td><span className="sm text-sm2">1d 4h</span></td>
                  <td><span className="badge warn">Waiting</span></td>
                </Act>
                <Act as="tr" go="/support-partner/case-detail" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">#48790</b></td>
                  <td>
                    <div>
                      <div className="b font-b sm text-sm2">Custom domain not verifying</div>
                      <div className="xs text-xs2 m text-ink-3">Green Bowl Co. · Domains</div>
                    </div>
                  </td>
                  <td><span className="badge">Low</span></td>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                      <div className="f1 flex-1 min-w-0"><div className="t trunc">Tom Reyes</div></div>
                    </div>
                  </td>
                  <td><span className="sm text-sm2">2d</span></td>
                  <td><span className="badge warn">In progress</span></td>
                </Act>
                <Act as="tr" go="/support-partner/case-detail" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">#48781</b></td>
                  <td>
                    <div>
                      <div className="b font-b sm text-sm2">Rider app crashes on Android 15</div>
                      <div className="xs text-xs2 m text-ink-3">Ocean Catch · Mobile</div>
                    </div>
                  </td>
                  <td><span className="badge bad">High</span></td>
                  <td><span className="m text-ink-3 sm text-sm2">Unassigned</span></td>
                  <td><span className="sm text-sm2">38m</span></td>
                  <td><span className="badge info">New</span></td>
                </Act>
              </tbody>
            </table>
          </div>
          <div className="pager">
            <span>Showing 1–6 of 128</span>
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

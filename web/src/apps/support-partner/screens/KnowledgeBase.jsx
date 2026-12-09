/* Support & Partner · Knowledge base
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function KnowledgeBase() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Knowledge base</h1>
          <div className="sub">412 articles · 8 languages</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New article</span>
          </button>
        </div>
      </div>
      <div className="card grad">
        <div className="card-b p-5 text-center">
          <div className="xl text-[22px] b font-b">How can we help?</div>
          <div className="mt-3" style={{ maxWidth: "520px", margin: "12px auto 0" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search articles…" defaultValue="" />
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="sparkle" size={18} /></span>
            <div className="b font-b mt-3">Getting started</div>
            <div className="sm text-sm2 m text-ink-3">38 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="book" size={18} /></span>
            <div className="b font-b mt-3">{"Menu & catalog"}</div>
            <div className="sm text-sm2 m text-ink-3">61 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="card" size={18} /></span>
            <div className="b font-b mt-3">{"Orders & payments"}</div>
            <div className="sm text-sm2 m text-ink-3">54 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="monitor" size={18} /></span>
            <div className="b font-b mt-3">{"POS & hardware"}</div>
            <div className="sm text-sm2 m text-ink-3">47 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="chef" size={18} /></span>
            <div className="b font-b mt-3">Kitchen display</div>
            <div className="sm text-sm2 m text-ink-3">22 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="truck" size={18} /></span>
            <div className="b font-b mt-3">Delivery</div>
            <div className="sm text-sm2 m text-ink-3">31 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="receipt" size={18} /></span>
            <div className="b font-b mt-3">Billing</div>
            <div className="sm text-sm2 m text-ink-3">29 articles</div>
          </div>
        </div>
        <div className="card hover">
          <div className="card-b">
            <span className="sq"><Icon name="plug" size={18} /></span>
            <div className="b font-b mt-3">Integrations</div>
            <div className="sm text-sm2 m text-ink-3">44 articles</div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Most viewed</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Article</th>
                    <th>Category</th>
                    <th>Views (30d)</th>
                    <th>Helpful</th>
                    <th>Updated</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>Connect a thermal printer</b></td>
                    <td>{"POS & hardware"}</td>
                    <td>8,412</td>
                    <td>92%</td>
                    <td>Nov 2</td>
                    <td><span className="badge ok">Published</span></td>
                  </tr>
                  <tr>
                    <td><b>Set up delivery zones</b></td>
                    <td>Delivery</td>
                    <td>6,190</td>
                    <td>88%</td>
                    <td>Oct 18</td>
                    <td><span className="badge ok">Published</span></td>
                  </tr>
                  <tr>
                    <td><b>Reconnect Uber Eats</b></td>
                    <td>Integrations</td>
                    <td>4,022</td>
                    <td>79%</td>
                    <td>Sep 30</td>
                    <td><span className="badge warn">Review</span></td>
                  </tr>
                  <tr>
                    <td><b>Close a register shift</b></td>
                    <td>{"POS & hardware"}</td>
                    <td>3,870</td>
                    <td>94%</td>
                    <td>Nov 10</td>
                    <td><span className="badge ok">Published</span></td>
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

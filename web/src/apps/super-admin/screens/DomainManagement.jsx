/* Super Admin · Domain management
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function DomainManagement() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Domains</h1>
          <div className="sub">2,811 custom domains · TLS auto-renewal</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add domain</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search domain…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Custom</button>
            <button className="chip">Subdomain</button>
            <button className="chip">Issues</button>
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
                  <th>Domain</th>
                  <th>Tenant</th>
                  <th>Type</th>
                  <th>DNS</th>
                  <th>SSL</th>
                  <th>Expires</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">saffronandsage.com</b></td>
                  <td>{"Saffron & Sage"}</td>
                  <td><span className="tag">Custom</span></td>
                  <td><span className="badge ok">Verified</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Feb 2027</td>
                  <td><button className="btn sm ghost icon"><Icon name="refresh" size={15} /></button></td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">order.bellanapoli.it</b></td>
                  <td>Bella Napoli</td>
                  <td><span className="tag">Custom</span></td>
                  <td><span className="badge ok">Verified</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Jan 2027</td>
                  <td><button className="btn sm ghost icon"><Icon name="refresh" size={15} /></button></td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">tokyoramen.jp</b></td>
                  <td>Tokyo Ramen House</td>
                  <td><span className="tag">Custom</span></td>
                  <td><span className="badge ok">Verified</span></td>
                  <td><span className="badge warn">Pending</span></td>
                  <td>Dec 2026</td>
                  <td><button className="btn sm ghost icon"><Icon name="refresh" size={15} /></button></td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">green-bowl.sapience.app</b></td>
                  <td>Green Bowl Co.</td>
                  <td><span className="tag">Subdomain</span></td>
                  <td><span className="badge ok">Verified</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Auto</td>
                  <td><button className="btn sm ghost icon"><Icon name="refresh" size={15} /></button></td>
                </tr>
                <tr>
                  <td><b className="font-[family-name:var(--mono)] text-sm2">eat.tacoloco.mx</b></td>
                  <td>Taco Loco</td>
                  <td><span className="tag">Custom</span></td>
                  <td><span className="badge bad">Failed</span></td>
                  <td><span className="badge bad">Expired</span></td>
                  <td>—</td>
                  <td><button className="btn sm ghost icon"><Icon name="refresh" size={15} /></button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>DNS instructions (eat.tacoloco.mx)</h3></div></div>
          <div className="card-b">
            <div className="font-[family-name:var(--mono)] text-sm2 sm" style={{ background: "#15191C", color: "#D7DEE3", borderRadius: "12px", padding: "14px 16px", whiteSpace: "pre-wrap", lineHeight: "1.65", overflow: "auto" }}>
              CNAME  eat      →  edge.sapience.app
TXT    _sapience →  verify=tn_6x2k91a

Status: CNAME not found (last check 2 min ago)
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Reserved subdomains</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="tag">www</span>
              <span className="tag">admin</span>
              <span className="tag">api</span>
              <span className="tag">app</span>
              <span className="tag">help</span>
              <span className="tag">status</span>
              <span className="tag">mail</span>
              <span className="tag">cdn</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

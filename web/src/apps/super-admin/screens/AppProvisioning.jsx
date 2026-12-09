/* Super Admin · App provisioning
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function AppProvisioning() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>White-label app provisioning</h1>
          <div className="sub">Build, sign and submit tenant apps</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New build</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Build pipeline</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Tenant</th>
                    <th>App</th>
                    <th>Platform</th>
                    <th>Version</th>
                    <th>Stage</th>
                    <th>Updated</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Saffron & Sage"}</td>
                    <td><b>Saffron Rewards</b></td>
                    <td><span className="tag">iOS</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">2.3.0 (412)</span></td>
                    <td><span className="badge warn">Review</span></td>
                    <td>2h ago</td>
                  </tr>
                  <tr>
                    <td>{"Saffron & Sage"}</td>
                    <td><b>Saffron Rewards</b></td>
                    <td><span className="tag">Android</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">2.3.0 (412)</span></td>
                    <td><span className="badge ok">Live</span></td>
                    <td>2h ago</td>
                  </tr>
                  <tr>
                    <td>Tokyo Ramen House</td>
                    <td><b>Tokyo Ramen</b></td>
                    <td><span className="tag">iOS</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">1.8.2 (220)</span></td>
                    <td><span className="badge ok">Live</span></td>
                    <td>2h ago</td>
                  </tr>
                  <tr>
                    <td>Urban Bakehouse</td>
                    <td><b>Urban Bakes</b></td>
                    <td><span className="tag">iOS</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">1.0.0 (1)</span></td>
                    <td><span className="badge info">Running</span></td>
                    <td>2h ago</td>
                  </tr>
                  <tr>
                    <td>Ocean Catch</td>
                    <td><b>Ocean Catch</b></td>
                    <td><span className="tag">Android</span></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">1.1.0 (18)</span></td>
                    <td><span className="badge bad">Rejected</span></td>
                    <td>2h ago</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Urban Bakes · iOS 1.0.0</h3></div></div>
          <div className="card-b">
            <div className="steps">
              <span className="step done">
                <i><Icon name="check" size={13} /></i>
                <span className="hide-m">Assets</span>
              </span>
              <span className="step-sep done" />
              <span className="step done">
                <i><Icon name="check" size={13} /></i>
                <span className="hide-m">Config</span>
              </span>
              <span className="step-sep done" />
              <span className="step now">
                <i>3</i>
                <span className="hide-m">Build</span>
              </span>
              <span className="step-sep" />
              <span className="step">
                <i>4</i>
                <span className="hide-m">Sign</span>
              </span>
              <span className="step-sep" />
              <span className="step">
                <i>5</i>
                <span className="hide-m">Submit</span>
              </span>
              <span className="step-sep" />
              <span className="step">
                <i>6</i>
                <span className="hide-m">Live</span>
              </span>
            </div>
            <div className="mt-4">
              <dl className="kv">
                <dt>Bundle ID</dt>
                <dd><span className="font-[family-name:var(--mono)] text-sm2">app.sapience.urbanbakes</span></dd>
                <dt>Store account</dt>
                <dd>Tenant-owned (Apple Dev)</dd>
                <dt>Legal</dt>
                <dd>Privacy policy ✓ · Terms ✓</dd>
                <dt>Push certs</dt>
                <dd>Valid until Aug 2027</dd>
              </dl>
            </div>
            <div className="mt-4">
              <div className="prog"><i style={{ width: "55%" }} /></div>
              <div className="xs text-xs2 m text-ink-3 mt-1">Compiling native modules… 55%</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

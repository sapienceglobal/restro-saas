/* Support & Partner · Referred tenants
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function ReferredTenants() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Referred tenants</h1>
          <div className="sub">48 tenants</div>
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
          <div style={{ width: "260px" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Onboarding</button>
            <button className="chip">Live</button>
            <button className="chip">At risk</button>
          </Choice>
          <div className="ml-auto flex items-center gap-2 flex-wrap" />
        </div>
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Tenant</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Since</th>
                  <th className="num">MRR</th>
                  <th>Go-live</th>
                  <th>Access</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>{"S&"}</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">{"Saffron & Sage"}</div>
                        <div className="s trunc">Maya Patel</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Professional</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Jan 2026</td>
                  <td className="num">$499</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "100%" }} /></div></td>
                  <td><span className="badge nd">None</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>BN</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Bella Napoli</div>
                        <div className="s trunc">Giulia Romano</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Mar 2026</td>
                  <td className="num">$199</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "100%" }} /></div></td>
                  <td><span className="badge ok">Delegated</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>TR</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Tokyo Ramen House</div>
                        <div className="s trunc">Kenji Sato</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Enterprise</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Apr 2026</td>
                  <td className="num">$2,400</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "100%" }} /></div></td>
                  <td><span className="badge ok">Delegated</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>GB</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Green Bowl Co.</div>
                        <div className="s trunc">Hannah Moore</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Starter</span></td>
                  <td><span className="badge warn">Trial</span></td>
                  <td>Jun 2026</td>
                  <td className="num">$0</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "60%" }} /></div></td>
                  <td><span className="badge nd">None</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#BE3D6B" }}>BR</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Burger Republic</div>
                        <div className="s trunc">Jake Turner</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Professional</span></td>
                  <td><span className="badge warn">Past due</span></td>
                  <td>Jul 2026</td>
                  <td className="num">$499</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "100%" }} /></div></td>
                  <td><span className="badge ok">Delegated</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#2A65AA" }}>SR</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Spice Route</div>
                        <div className="s trunc">Rohan Iyer</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Aug 2026</td>
                  <td className="num">$199</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "100%" }} /></div></td>
                  <td><span className="badge ok">Delegated</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#0E8F8A" }}>TD</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">The Daily Grind</div>
                        <div className="s trunc">Olivia Chen</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Starter</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>Sep 2026</td>
                  <td className="num">$49</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "30%" }} /></div></td>
                  <td><span className="badge nd">None</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <span className="av" style={{ background: "#B8860B" }}>TL</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Taco Loco</div>
                        <div className="s trunc">Diego Ramirez</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge bad">Suspended</span></td>
                  <td>Oct 2026</td>
                  <td className="num">$199</td>
                  <td><div style={{ width: "90px" }} className="prog sm"><i style={{ width: "100%" }} /></div></td>
                  <td><span className="badge ok">Delegated</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

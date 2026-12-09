/* Super Admin · Tenant directory
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function TenantDirectory() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Tenants</h1>
          <div className="sub">3,214 tenants · 9,880 locations</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Create tenant</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search tenant, ID, domain, owner…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Active</button>
            <button className="chip">Trial</button>
            <button className="chip">Past due</button>
            <button className="chip">Suspended</button>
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
          <div className="bulk">
            <b data-count>0</b>
            {" selected"}
            <span className="f1 flex-1 min-w-0" />
            <button className="btn sm"><span>Change plan</span></button>
            <button className="btn sm"><span>Send announcement</span></button>
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                  <th>Tenant</th>
                  <th>Owner</th>
                  <th>Plan</th>
                  <th>Status</th>
                  <th>Region</th>
                  <th className="num">Locations</th>
                  <th className="num">MRR</th>
                  <th className="num">Orders (30d)</th>
                  <th>Since</th>
                </tr>
              </thead>
              <tbody>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>S</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">{"Saffron & Sage"}</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6el</div>
                      </div>
                    </div>
                  </td>
                  <td>Maya Patel</td>
                  <td><span className="tag">Professional</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>US</td>
                  <td className="num">4</td>
                  <td className="num">$499</td>
                  <td className="num">1,200</td>
                  <td>Jan 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>B</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Bella Napoli</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6fm</div>
                      </div>
                    </div>
                  </td>
                  <td>Giulia Romano</td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>IT</td>
                  <td className="num">2</td>
                  <td className="num">$199</td>
                  <td className="num">9,119</td>
                  <td>Mar 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>T</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Tokyo Ramen House</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6gn</div>
                      </div>
                    </div>
                  </td>
                  <td>Kenji Sato</td>
                  <td><span className="tag">Enterprise</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>JP</td>
                  <td className="num">18</td>
                  <td className="num">$2,400</td>
                  <td className="num">8,038</td>
                  <td>Apr 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>G</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Green Bowl Co.</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6ho</div>
                      </div>
                    </div>
                  </td>
                  <td>Hannah Moore</td>
                  <td><span className="tag">Starter</span></td>
                  <td><span className="badge warn">Trial</span></td>
                  <td>UK</td>
                  <td className="num">1</td>
                  <td className="num">$0</td>
                  <td className="num">6,957</td>
                  <td>Jun 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>B</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Burger Republic</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6ip</div>
                      </div>
                    </div>
                  </td>
                  <td>Jake Turner</td>
                  <td><span className="tag">Professional</span></td>
                  <td><span className="badge warn">Past due</span></td>
                  <td>US</td>
                  <td className="num">6</td>
                  <td className="num">$499</td>
                  <td className="num">5,876</td>
                  <td>Jul 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>S</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Spice Route</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6jq</div>
                      </div>
                    </div>
                  </td>
                  <td>Rohan Iyer</td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>IN</td>
                  <td className="num">3</td>
                  <td className="num">$199</td>
                  <td className="num">4,795</td>
                  <td>Aug 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>T</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">The Daily Grind</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6kr</div>
                      </div>
                    </div>
                  </td>
                  <td>Olivia Chen</td>
                  <td><span className="tag">Starter</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>AU</td>
                  <td className="num">1</td>
                  <td className="num">$49</td>
                  <td className="num">3,714</td>
                  <td>Sep 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>T</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Taco Loco</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6ls</div>
                      </div>
                    </div>
                  </td>
                  <td>Diego Ramirez</td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge bad">Suspended</span></td>
                  <td>MX</td>
                  <td className="num">2</td>
                  <td className="num">$199</td>
                  <td className="num">2,633</td>
                  <td>Oct 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>O</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Ocean Catch</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6mt</div>
                      </div>
                    </div>
                  </td>
                  <td>Sam Wright</td>
                  <td><span className="tag">Professional</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>CA</td>
                  <td className="num">5</td>
                  <td className="num">$499</td>
                  <td className="num">1,552</td>
                  <td>Jan 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>L</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Le Petit Bistro</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6nu</div>
                      </div>
                    </div>
                  </td>
                  <td>Camille Dubois</td>
                  <td><span className="tag">Starter</span></td>
                  <td><span className="badge warn">Trial</span></td>
                  <td>FR</td>
                  <td className="num">1</td>
                  <td className="num">$0</td>
                  <td className="num">9,471</td>
                  <td>Mar 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>D</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Dragon Wok</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6ov</div>
                      </div>
                    </div>
                  </td>
                  <td>Wei Lin</td>
                  <td><span className="tag">Growth</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>SG</td>
                  <td className="num">3</td>
                  <td className="num">$199</td>
                  <td className="num">8,390</td>
                  <td>Apr 2026</td>
                </Act>
                <Act as="tr" go="/super-admin/tenant-details" className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td>
                    <div className="cell">
                      <span className="sq" style={{ width: "34px", height: "34px" }}>U</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Urban Bakehouse</div>
                        <div className="s font-[family-name:var(--mono)] text-sm2">tn_6pw</div>
                      </div>
                    </div>
                  </td>
                  <td>Lena Fischer</td>
                  <td><span className="tag">Enterprise</span></td>
                  <td><span className="badge ok">Active</span></td>
                  <td>DE</td>
                  <td className="num">12</td>
                  <td className="num">$1,800</td>
                  <td className="num">7,309</td>
                  <td>Jun 2026</td>
                </Act>
              </tbody>
            </table>
          </div>
          <div className="pager">
            <span>Showing 1–12 of 3,214</span>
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

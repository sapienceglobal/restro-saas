/* Super Admin · Tenant details
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function TenantDetails() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Tenants
            <Icon name="chevR" size={12} />
            {"Saffron & Sage"}
          </div>
          <h1>{"Saffron & Sage"}</h1>
          <div className="sub">
            <span className="font-[family-name:var(--mono)] text-sm2">tn_6el</span>
            {" · saffron-sage.sapience.app · created Jan 12, 2026"}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" go="/super-admin/tenant-impersonation-approvals" className="btn">
            <Icon name="eye" size={17} />
            <span>Impersonate</span>
          </Act>
          <Act as="button" go="/super-admin/tenant-lifecycle-actions" className="btn">
            <Icon name="more" size={17} />
            <span>Actions</span>
          </Act>
          <button className="btn primary">
            <Icon name="life" size={17} />
            <span>Open support case</span>
          </button>
        </div>
      </div>
      <Choice as="div" item=":scope>button" className="tabs" role="tablist">
        <button className="on" role="tab">Overview</button>
        <button role="tab">Subscription</button>
        <button role="tab">Usage</button>
        <button role="tab">Locations</button>
        <button role="tab">Users</button>
        <button role="tab">Domains</button>
        <button role="tab">Integrations</button>
        <button role="tab">Audit</button>
      </Choice>
      <div className="mt-4">
        <div className="kpis">
          <div className="card kpi">
            <div className="l">
              Plan
              <span className="sq"><Icon name="layers" size={17} /></span>
            </div>
            <div className="v">Professional</div>
          </div>
          <div className="card kpi">
            <div className="l">
              MRR
              <span className="sq"><Icon name="wallet" size={17} /></span>
            </div>
            <div className="v">$499.00</div>
          </div>
          <div className="card kpi">
            <div className="l">
              Orders (30d)
              <span className="sq"><Icon name="bag" size={17} /></span>
            </div>
            <div className="v">4,120</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+7.8% "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
          <div className="card kpi">
            <div className="l">
              GMV (30d)
              <span className="sq"><Icon name="trend" size={17} /></span>
            </div>
            <div className="v">$58,872</div>
            <div className="d up">
              <Icon name="chevU" size={14} />
              {"+10.4% "}
              <span className="m text-ink-3">vs last period</span>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Profile</h3></div></div>
            <div className="card-b">
              <dl className="kv">
                <dt>Legal name</dt>
                <dd>{"Saffron & Sage Hospitality LLC"}</dd>
                <dt>Owner</dt>
                <dd>Maya Patel · maya@saffronandsage.com</dd>
                <dt>Country / currency</dt>
                <dd>United States · USD</dd>
                <dt>Tax ID</dt>
                <dd>US-88-1209331</dd>
                <dt>Data region</dt>
                <dd>us-west-2</dd>
                <dt>Payment model</dt>
                <dd>Direct settlement (Stripe Connect)</dd>
                <dt>Health score</dt>
                <dd>
                  <span className="flex items-center gap-2">
                    <div style={{ width: "120px" }} className="prog ok sm"><i style={{ width: "86%" }} /></div>
                    {" 86 / 100"}
                  </span>
                </dd>
              </dl>
            </div>
          </div>
          <div className="card">
            <div className="card-h" style={{ paddingBottom: "14px" }}>
              <div><h3>Locations</h3></div>
              <div className="flex items-center gap-2" />
            </div>
            <TableX>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Location</th>
                      <th>Status</th>
                      <th className="num">Orders (30d)</th>
                      <th>Devices</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Downtown</td>
                      <td><span className="badge ok">Open</span></td>
                      <td className="num">1,260</td>
                      <td>5 online</td>
                    </tr>
                    <tr>
                      <td>Riverside</td>
                      <td><span className="badge ok">Open</span></td>
                      <td className="num">930</td>
                      <td>3 online</td>
                    </tr>
                    <tr>
                      <td>Airport T2</td>
                      <td><span className="badge warn">Busy</span></td>
                      <td className="num">1,710</td>
                      <td>7 online</td>
                    </tr>
                    <tr>
                      <td>Uptown Kitchen</td>
                      <td><span className="badge bad">Closed</span></td>
                      <td className="num">0</td>
                      <td>0 online</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TableX>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h">
              <div><h3>Entitlements</h3></div>
              <div className="flex items-center gap-2">
                <Act as="button" go="/super-admin/feature-entitlements" className="btn sm ghost">
                  <Icon name="edit" size={15} />
                  <span>Edit</span>
                </Act>
              </div>
            </div>
            <div className="card-b">
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">POS</div>
                  <div className="d">Included</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Kitchen display</div>
                  <div className="d">Included</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Inventory</div>
                  <div className="d">Included</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Multi-location</div>
                  <div className="d">Included</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Delivery integrations</div>
                  <div className="d">Add-on</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">White-label app</div>
                  <div className="d">Not in plan</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">SSO</div>
                  <div className="d">Not in plan</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Activity</h3></div></div>
            <div className="card-b">
              <div className="tl">
                <div className="tl-i done">
                  <div className="flex items-center justify-between gap-2">
                    <div className="tt">Plan add-on enabled</div>
                    <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Nov 1</div>
                  </div>
                  <div className="td">Delivery integrations</div>
                </div>
                <div className="tl-i done">
                  <div className="flex items-center justify-between gap-2">
                    <div className="tt">New location</div>
                    <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Oct 22</div>
                  </div>
                  <div className="td">Uptown Kitchen</div>
                </div>
                <div className="tl-i done">
                  <div className="flex items-center justify-between gap-2">
                    <div className="tt">Custom domain verified</div>
                    <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">Feb 3</div>
                  </div>
                  <div className="td">saffronandsage.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

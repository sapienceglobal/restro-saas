/* Super Admin · Feature entitlements
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function FeatureEntitlements() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Feature entitlements</h1>
          <div className="sub">Flags enforced at API gateway — disabled features return 403 entitlement_required</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="edit" size={17} />
            <span>Tenant override</span>
          </button>
          <Act as="button" toast="Entitlements published" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="card flush">
        <div className="card-b flush">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Feature flag</th>
                  <th className="text-center">Starter</th>
                  <th className="text-center">Growth</th>
                  <th className="text-center">Professional</th>
                  <th className="text-center">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <b>Online ordering</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">online_ordering</div>
                  </td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>{"QR menu & table ordering"}</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">qr_menu_table_ordering</div>
                  </td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>POS</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">pos</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>Kitchen display (KDS)</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">kitchen_display_kds</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>{"Promotions & loyalty"}</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">promotions_loyalty</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>{"Inventory & recipes"}</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">inventory_recipes</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>Multi-location</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">multi_location</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>Delivery integrations</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">delivery_integrations</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="badge warn nd">Add-on</span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>White-label app</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">white_label_app</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="badge warn nd">Add-on</span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>SSO / SCIM</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">sso_scim</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
                <tr>
                  <td>
                    <b>{"Public API & webhooks"}</b>
                    <div className="xs text-xs2 m text-ink-3 font-[family-name:var(--mono)] text-sm2">public_api_webhooks</div>
                  </td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                  <td className="text-center"><span className="badge warn nd">Limited</span></td>
                  <td className="text-center"><span className="ok-t"><Icon name="checkc" size={20} /></span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card flush">
          <div className="card-h"><div><h3>Usage limits</h3></div></div>
          <div className="card-b flush">
            <TableX>
              <div className="tbl-wrap">
                <table className="tbl compact">
                  <thead>
                    <tr>
                      <th>Limit</th>
                      <th>Starter</th>
                      <th>Growth</th>
                      <th>Pro</th>
                      <th>Ent.</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Locations</b></td>
                      <td>1</td>
                      <td>3</td>
                      <td>10</td>
                      <td>∞</td>
                    </tr>
                    <tr>
                      <td><b>Staff seats</b></td>
                      <td>5</td>
                      <td>25</td>
                      <td>75</td>
                      <td>∞</td>
                    </tr>
                    <tr>
                      <td><b>Orders / mo</b></td>
                      <td>1k</td>
                      <td>5k</td>
                      <td>10k</td>
                      <td>∞</td>
                    </tr>
                    <tr>
                      <td><b>API calls / min</b></td>
                      <td>—</td>
                      <td>60</td>
                      <td>600</td>
                      <td>Custom</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TableX>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Tenant overrides (12)</h3></div></div>
          <div className="card-b">
            <div className="li">
              <span className="av" style={{ background: "#2A65AA" }}>SR</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Spice Route</div>
                <div className="s">Inventory enabled until Dec 31 (pilot)</div>
              </div>
              <div className="r"><button className="btn sm ghost icon"><Icon name="edit" size={15} /></button></div>
            </div>
            <div className="li">
              <span className="av" style={{ background: "#C2501A" }}>OC</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Ocean Catch</div>
                <div className="s">Locations limit 12 (contract)</div>
              </div>
              <div className="r"><button className="btn sm ghost icon"><Icon name="edit" size={15} /></button></div>
            </div>
            <div className="li">
              <span className="av" style={{ background: "#6B4FD3" }}>LP</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t trunc">Le Petit Bistro</div>
                <div className="s">POS trial 14 days</div>
              </div>
              <div className="r"><button className="btn sm ghost icon"><Icon name="edit" size={15} /></button></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

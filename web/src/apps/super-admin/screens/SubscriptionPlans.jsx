/* Super Admin · Subscription plans
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function SubscriptionPlans() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Subscription plans</h1>
          <div className="sub">{"Prices are configurable per region & currency"}</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New plan</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="text-md2">Starter</b>
              <span className="badge ok">Published</span>
            </div>
            <div className="text-[30px] b font-b mt-2">
              $49
              <span className="sm text-sm2 m text-ink-3">/mo</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">$39/mo yearly · 1420 tenants</div>
            <div className="dvd" />
            <div className="flex flex-col gap-1.5">
              <div className="tick">
                <Icon name="check" size={15} />
                1 location
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"Branded website & QR menu"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"Online ordering & payments"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Basic reports
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Email support
              </div>
            </div>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="edit" size={15} />
              <span>Edit</span>
            </button>
          </div>
        </div>
        <div className="card sel">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="text-md2">Growth</b>
              <span className="badge ok">Published</span>
            </div>
            <div className="text-[30px] b font-b mt-2">
              $199
              <span className="sm text-sm2 m text-ink-3">/mo</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">$159/mo yearly · 1110 tenants</div>
            <div className="dvd" />
            <div className="flex flex-col gap-1.5">
              <div className="tick">
                <Icon name="check" size={15} />
                Everything in Starter
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"POS & Kitchen Display"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"Promotions & coupons"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"CRM & loyalty"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Advanced analytics
              </div>
            </div>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="edit" size={15} />
              <span>Edit</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="text-md2">Professional</b>
              <span className="badge ok">Published</span>
            </div>
            <div className="text-[30px] b font-b mt-2">
              $499
              <span className="sm text-sm2 m text-ink-3">/mo</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">$399/mo yearly · 588 tenants</div>
            <div className="dvd" />
            <div className="flex flex-col gap-1.5">
              <div className="tick">
                <Icon name="check" size={15} />
                Everything in Growth
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Multi-location (up to 10)
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"Inventory & recipes"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Delivery integrations
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Priority support
              </div>
            </div>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="edit" size={15} />
              <span>Edit</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center justify-between">
              <b className="text-md2">Enterprise</b>
              <span className="badge warn">Draft</span>
            </div>
            <div className="text-[30px] b font-b mt-2">
              Custom
              <span className="sm text-sm2 m text-ink-3" />
            </div>
            <div className="sm text-sm2 m text-ink-3">Negotiated · 96 tenants</div>
            <div className="dvd" />
            <div className="flex flex-col gap-1.5">
              <div className="tick">
                <Icon name="check" size={15} />
                Everything in Professional
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"SSO & SCIM"}
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Custom SLA
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                Dedicated infrastructure
              </div>
              <div className="tick">
                <Icon name="check" size={15} />
                {"Full API & webhooks"}
              </div>
            </div>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="edit" size={15} />
              <span>Edit</span>
            </button>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Regional price books</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Region</th>
                    <th>Currency</th>
                    <th>Starter</th>
                    <th>Growth</th>
                    <th>Professional</th>
                    <th>Tax mode</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>United States</b></td>
                    <td>USD</td>
                    <td>$49</td>
                    <td>$199</td>
                    <td>$499</td>
                    <td><span className="tag">Exclusive</span></td>
                  </tr>
                  <tr>
                    <td><b>European Union</b></td>
                    <td>EUR</td>
                    <td>€45</td>
                    <td>€185</td>
                    <td>€465</td>
                    <td><span className="tag">Inclusive (VAT)</span></td>
                  </tr>
                  <tr>
                    <td><b>United Kingdom</b></td>
                    <td>GBP</td>
                    <td>£39</td>
                    <td>£159</td>
                    <td>£399</td>
                    <td><span className="tag">Inclusive (VAT)</span></td>
                  </tr>
                  <tr>
                    <td><b>India</b></td>
                    <td>INR</td>
                    <td>₹2,499</td>
                    <td>₹9,999</td>
                    <td>₹24,999</td>
                    <td><span className="tag">Exclusive (GST)</span></td>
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

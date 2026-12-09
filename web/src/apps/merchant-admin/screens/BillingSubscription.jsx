/* Merchant Admin · Billing / subscription
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function BillingSubscription() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"Billing & subscription"}</h1>
          <div className="sub">Managed by Sapience RestaurantCloud</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="arrowUR" size={17} />
            <span>Billing portal</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card grad">
          <div className="card-b p-5">
            <div className="flex items-center justify-between top items-start flex-wrap gap-3">
              <div>
                <div className="sm text-sm2" style={{ opacity: ".8" }}>Current plan</div>
                <div className="text-[30px] b font-b">Professional · Yearly</div>
                <div className="sm text-sm2" style={{ opacity: ".85" }}>$399/mo billed annually · renews Mar 1, 2027</div>
              </div>
              <div className="flex items-center gap-2">
                <button className="btn" style={{ background: "#fff", color: "var(--pri-700)", border: "0" }}>
                  <span>Change plan</span>
                </button>
                <button className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", borderColor: "rgba(255,255,255,.3)" }}>
                  <span>Add-ons</span>
                </button>
              </div>
            </div>
            <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-6">
              <div>
                <div className="flex items-center justify-between sm text-sm2">
                  <span style={{ opacity: ".85" }}>Locations</span>
                  <b>4 / 10</b>
                </div>
                <div className="prog mt-2" style={{ background: "rgba(255,255,255,.2)" }}>
                  <i style={{ width: "40%", background: "#fff" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between sm text-sm2">
                  <span style={{ opacity: ".85" }}>Staff seats</span>
                  <b>42 / 75</b>
                </div>
                <div className="prog mt-2" style={{ background: "rgba(255,255,255,.2)" }}>
                  <i style={{ width: "56.00000000000001%", background: "#fff" }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between sm text-sm2">
                  <span style={{ opacity: ".85" }}>Orders this month</span>
                  <b>4,120 / 10,000</b>
                </div>
                <div className="prog mt-2" style={{ background: "rgba(255,255,255,.2)" }}>
                  <i style={{ width: "41.199999999999996%", background: "#fff" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Payment method</h3></div></div>
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="card" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Visa ending 8812</div>
                <div className="sm text-sm2 m text-ink-3">Expires 09/28 · billing@saffronandsage.com</div>
              </div>
            </div>
            <div className="mt-3"><button className="btn sm"><span>Update</span></button></div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Invoices</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th className="num">Amount</th>
                    <th>Status</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-0311</span></td>
                    <td>Nov 01, 2026</td>
                    <td>Add-on: Delivery integrations</td>
                    <td className="num">$49.00</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-0244</span></td>
                    <td>Oct 01, 2026</td>
                    <td>Add-on: Delivery integrations</td>
                    <td className="num">$49.00</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-0102</span></td>
                    <td>Mar 01, 2026</td>
                    <td>Professional · annual</td>
                    <td className="num">$4,788.00</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Active add-ons</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Delivery integrations</div>
                <div className="d">$49/mo</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">White-label mobile app</div>
                <div className="d">$149/mo</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Advanced CRM</div>
                <div className="d">$39/mo</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

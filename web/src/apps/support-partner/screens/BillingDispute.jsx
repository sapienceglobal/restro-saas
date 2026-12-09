/* Support & Partner · Billing dispute
   Converted from the HTML design (assets/js/screens/support-partner.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function BillingDispute() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Cases
            <Icon name="chevR" size={12} />
            #48807
          </div>
          <h1>Billing dispute · Burger Republic</h1>
          <div className="sub">Case #48807 · “Charged twice for November”</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn danger"><span>Reject</span></button>
          <Act as="button" toast="Sent to Finance for 2nd approval" className="btn primary">
            <Icon name="check" size={17} />
            <span>Approve refund $499</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>Charges</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Provider ref</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8812</span></td>
                    <td>Nov 1, 09:00</td>
                    <td>$499.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">ch_3Q7…a1</span></td>
                    <td><span className="badge bad">Failed</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8812</span></td>
                    <td>Nov 4, 09:00</td>
                    <td>$499.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">ch_3Q8…b7</span></td>
                    <td><span className="badge ok">Paid</span></td>
                  </tr>
                  <tr>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8812</span></td>
                    <td>Nov 4, 09:02</td>
                    <td>$499.00</td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2 sm">ch_3Q8…c2</span></td>
                    <td><span className="badge ok">Paid</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="flex flex-col gap-4">
          <div className="alert bad">
            <Icon name="alert" size={18} />
            <div className="f1 flex-1 min-w-0">
              <b>Duplicate charge detected</b>
              Two successful charges 2 min apart for the same invoice — retry was not idempotent.
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Resolution</h3></div></div>
            <div className="card-b">
              <Choice as="div" item=":scope>.opt" className="opts">
                <div className="opt on"><span className="sm text-sm2 b font-b">Refund duplicate to card</span></div>
                <div className="opt"><span className="sm text-sm2 b font-b">Credit to next invoice</span></div>
                <div className="opt"><span className="sm text-sm2 b font-b">Reject — no duplicate</span></div>
              </Choice>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

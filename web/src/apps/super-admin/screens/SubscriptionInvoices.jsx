/* Super Admin · Subscription invoices
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function SubscriptionInvoices() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0"><h1>Subscription invoices</h1></div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="download" size={17} />
            <span>Export</span>
          </button>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">Invoiced (Nov)</div>
          <div className="v">$498,210</div>
        </div>
        <div className="card kpi">
          <div className="l">Collected</div>
          <div className="v">$471,880</div>
        </div>
        <div className="card kpi">
          <div className="l">Outstanding</div>
          <div className="v">$26,330</div>
        </div>
        <div className="card kpi">
          <div className="l">Avg. days to pay</div>
          <div className="v">2.4</div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="toolbar">
            <div style={{ width: "280px", maxWidth: "100%" }}>
              <div className="inp-ic">
                <Icon name="search" size={17} />
                <input className="inp" placeholder="Search invoice or tenant…" defaultValue="" />
              </div>
            </div>
            <Choice as="div" item=":scope>.chip" className="chips">
              <button className="chip on">All</button>
              <button className="chip">Paid</button>
              <button className="chip">Open</button>
              <button className="chip">Overdue</button>
              <button className="chip">Void</button>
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
              <button className="btn sm">
                <Icon name="download" size={15} />
                <span>Export</span>
              </button>
              <button className="btn sm">
                <Icon name="trash" size={15} />
                <span>Delete</span>
              </button>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                    <th>Invoice</th>
                    <th>Tenant</th>
                    <th>Period</th>
                    <th className="num">Amount</th>
                    <th className="num">Tax</th>
                    <th>Status</th>
                    <th>Issued</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8810</span></td>
                    <td>{"Saffron & Sage"}</td>
                    <td>Nov 2026</td>
                    <td className="num">$499.00</td>
                    <td className="num">$39.92</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8811</span></td>
                    <td>Bella Napoli</td>
                    <td>Nov 2026</td>
                    <td className="num">$199.00</td>
                    <td className="num">$15.92</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8812</span></td>
                    <td>Tokyo Ramen House</td>
                    <td>Nov 2026</td>
                    <td className="num">$2,400.00</td>
                    <td className="num">$192.00</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8813</span></td>
                    <td>Green Bowl Co.</td>
                    <td>Nov 2026</td>
                    <td className="num">$49.00</td>
                    <td className="num">$3.92</td>
                    <td><span className="badge warn">Draft</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8814</span></td>
                    <td>Burger Republic</td>
                    <td>Nov 2026</td>
                    <td className="num">$499.00</td>
                    <td className="num">$39.92</td>
                    <td><span className="badge bad">Overdue</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8815</span></td>
                    <td>Spice Route</td>
                    <td>Nov 2026</td>
                    <td className="num">$199.00</td>
                    <td className="num">$15.92</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8816</span></td>
                    <td>The Daily Grind</td>
                    <td>Nov 2026</td>
                    <td className="num">$49.00</td>
                    <td className="num">$3.92</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8817</span></td>
                    <td>Taco Loco</td>
                    <td>Nov 2026</td>
                    <td className="num">$199.00</td>
                    <td className="num">$15.92</td>
                    <td><span className="badge bad">Void</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                  <tr>
                    <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                    <td><span className="font-[family-name:var(--mono)] text-sm2">INV-26-8818</span></td>
                    <td>Ocean Catch</td>
                    <td>Nov 2026</td>
                    <td className="num">$499.00</td>
                    <td className="num">$39.92</td>
                    <td><span className="badge ok">Paid</span></td>
                    <td>Nov 1</td>
                    <td><button className="btn sm ghost icon"><Icon name="download" size={15} /></button></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pager">
              <span>Showing 1–9 of 3,214</span>
              <div className="flex items-center gap-1.5">
                <button className="btn sm icon" aria-label="Previous"><Icon name="chevL" size={15} /></button>
                <button className="btn sm icon" aria-label="Next"><Icon name="chevR" size={15} /></button>
              </div>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}

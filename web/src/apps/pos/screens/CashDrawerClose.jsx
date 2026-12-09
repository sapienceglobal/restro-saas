/* POS · Cash drawer close
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function CashDrawerClose() {
  return (
    <>
      <div style={{ height: "100%", minHeight: "600px" }}>
        <div className="pos nt" style={{ position: "relative" }}>
          <nav className="pos-rail">
            <span className="logo" style={{ marginBottom: "14px" }}>S</span>
            <Act as="a" go="/pos/pos-order-builder">
              <Icon name="bag" size={22} />
              Order
            </Act>
            <a>
              <Icon name="table" size={22} />
              Tables
            </a>
            <Act as="a" go="/pos/receipt-invoice">
              <Icon name="receipt" size={22} />
              Orders
            </Act>
            <Act as="a" go="/pos/refund-void">
              <Icon name="undo" size={22} />
              Refunds
            </Act>
            <Act as="a" go="/pos/cash-drawer-close" className="on">
              <Icon name="cash" size={22} />
              Cash
            </Act>
            <Act as="a" go="/pos/pos-login" style={{ marginTop: "auto" }}>
              <Icon name="logout" size={22} />
              Lock
            </Act>
          </nav>
          <div className="pos-main">
            <div className="pos-top">
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Close drawer · Shift #4471</div>
                <div className="xs text-xs2 m text-ink-3">Downtown · Register 1 · Ben Okafor</div>
              </div>
              <span className="badge ok">Online</span>
              <span className="xs text-xs2 m text-ink-3 tnum hide-m">12:42 PM</span>
              <span className="av" style={{ background: "#5A6470" }}>BO</span>
            </div>
            <div className="pos-body">
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                <div className="card">
                  <div className="card-h">
                    <h3>Blind count</h3>
                    <span className="xs text-xs2 m text-ink-3">Expected total hidden</span>
                  </div>
                  <div className="card-b">
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>$100</b>
                      <Qty n={4} />
                      <span className="ml-auto b font-b tnum">$400.00</span>
                    </div>
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>$50</b>
                      <Qty n={6} />
                      <span className="ml-auto b font-b tnum">$300.00</span>
                    </div>
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>$20</b>
                      <Qty n={18} />
                      <span className="ml-auto b font-b tnum">$360.00</span>
                    </div>
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>$10</b>
                      <Qty n={14} />
                      <span className="ml-auto b font-b tnum">$140.00</span>
                    </div>
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>$5</b>
                      <Qty n={11} />
                      <span className="ml-auto b font-b tnum">$55.00</span>
                    </div>
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>$1</b>
                      <Qty n={37} />
                      <span className="ml-auto b font-b tnum">$37.00</span>
                    </div>
                    <div className="srow" style={{ padding: "8px 0" }}>
                      <b style={{ width: "60px" }}>25¢</b>
                      <Qty n={28} />
                      <span className="ml-auto b font-b tnum">$7.00</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="card">
                    <div className="card-b">
                      <div className="m text-ink-3 sm text-sm2">Counted cash</div>
                      <div className="text-[30px] b font-b">$1,339.00</div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b">
                      <dl className="kv">
                        <dt>Shift</dt>
                        <dd>8:52 AM – 2:10 PM</dd>
                        <dt>Transactions</dt>
                        <dd>204</dd>
                        <dt>Card total</dt>
                        <dd>$1,935.20</dd>
                        <dt>Cash sales</dt>
                        <dd>$1,184.50</dd>
                        <dt>Pay outs</dt>
                        <dd>-$42.00</dd>
                        <dt>Safe drops</dt>
                        <dd>-$500.00</dd>
                      </dl>
                    </div>
                  </div>
                  <div className="alert warn">
                    <Icon name="alert" size={18} />
                    <div className="f1 flex-1 min-w-0">
                      <b>Variance will be revealed after submit</b>
                      Variances over $5 need a manager to approve.
                    </div>
                  </div>
                  <Act as="button" toast="Shift closed · Z-report printed" className="btn primary xl btn-block">
                    <Icon name="check" size={17} />
                    <span>{"Submit count & close"}</span>
                  </Act>
                  <button className="btn xl btn-block">
                    <Icon name="printer" size={17} />
                    <span>Print X-report</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

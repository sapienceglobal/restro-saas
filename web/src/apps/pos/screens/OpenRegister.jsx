/* POS · Open register
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function OpenRegister() {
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
                <div className="b font-b text-md2">Open register</div>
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
                    <h3>Opening float</h3>
                    <span className="xs text-xs2 m text-ink-3">Count the drawer</span>
                  </div>
                  <div className="card-b">
                    <div className="srow">
                      <b style={{ width: "60px" }}>$20</b>
                      <Qty n={5} />
                      <span className="ml-auto b font-b tnum">$100.00</span>
                    </div>
                    <div className="srow">
                      <b style={{ width: "60px" }}>$10</b>
                      <Qty n={4} />
                      <span className="ml-auto b font-b tnum">$40.00</span>
                    </div>
                    <div className="srow">
                      <b style={{ width: "60px" }}>$5</b>
                      <Qty n={6} />
                      <span className="ml-auto b font-b tnum">$30.00</span>
                    </div>
                    <div className="srow">
                      <b style={{ width: "60px" }}>$1</b>
                      <Qty n={20} />
                      <span className="ml-auto b font-b tnum">$20.00</span>
                    </div>
                    <div className="srow">
                      <b style={{ width: "60px" }}>25¢</b>
                      <Qty n={20} />
                      <span className="ml-auto b font-b tnum">$5.00</span>
                    </div>
                    <div className="sumrow tot">
                      <span>Total float</span>
                      <span>$205.00</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="card">
                    <div className="card-b">
                      <dl className="kv">
                        <dt>Register</dt>
                        <dd>Register 1</dd>
                        <dt>Expected float</dt>
                        <dd>$200.00</dd>
                        <dt>Last close</dt>
                        <dd>Yesterday 11:08 PM · Ana T.</dd>
                        <dt>Variance</dt>
                        <dd><span className="warn-t b font-b">+$5.00</span></dd>
                      </dl>
                    </div>
                  </div>
                  <div className="alert warn">
                    <Icon name="alert" size={18} />
                    <div className="f1 flex-1 min-w-0">
                      <b>Float differs by $5.00</b>
                      Add a note or recount before opening.
                    </div>
                  </div>
                  <textarea className="ta" rows="2" placeholder="Note (optional)" defaultValue="Extra $5 in quarters from safe" />
                  <Act as="button" go="/pos/pos-order-builder" className="btn primary xl btn-block">
                    <Icon name="check" size={17} />
                    <span>Open register</span>
                  </Act>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

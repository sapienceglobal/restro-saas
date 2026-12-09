/* POS · Refund / void
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function RefundVoid() {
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
            <Act as="a" go="/pos/refund-void" className="on">
              <Icon name="undo" size={22} />
              Refunds
            </Act>
            <Act as="a" go="/pos/cash-drawer-close">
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
                <div className="b font-b text-md2">Refund / void</div>
                <div className="xs text-xs2 m text-ink-3">Downtown · Register 1 · Ben Okafor</div>
              </div>
              <span className="badge ok">Online</span>
              <div style={{ width: "240px" }} className="hide-m">
                <div className="inp-ic">
                  <Icon name="search" size={17} />
                  <input className="inp" placeholder="Order #, last 4 of card" defaultValue="" />
                </div>
              </div>
              <span className="xs text-xs2 m text-ink-3 tnum hide-m">12:42 PM</span>
              <span className="av" style={{ background: "#5A6470" }}>BO</span>
            </div>
            <div className="pos-body">
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                <div className="card">
                  <div className="card-h">
                    <h3>Order #1041 · 11:58 AM</h3>
                    <span className="badge ok">Paid</span>
                  </div>
                  <div className="card-b">
                    <label className="srow">
                      <label className="ck">
                        <input type="checkbox" />
                        <span />
                      </label>
                      <div className="f1 flex-1 min-w-0"><div className="t sm text-sm2">2 × Smash Burger Deluxe</div></div>
                      <b className="tnum">$32.00</b>
                    </label>
                    <label className="srow">
                      <label className="ck">
                        <input type="checkbox" defaultChecked />
                        <span />
                      </label>
                      <div className="f1 flex-1 min-w-0"><div className="t sm text-sm2">1 × Butter Chicken Bowl</div></div>
                      <b className="tnum">$16.00</b>
                    </label>
                    <label className="srow">
                      <label className="ck">
                        <input type="checkbox" />
                        <span />
                      </label>
                      <div className="f1 flex-1 min-w-0"><div className="t sm text-sm2">1 × Loaded Truffle Fries</div></div>
                      <b className="tnum">$7.00</b>
                    </label>
                    <label className="srow">
                      <label className="ck">
                        <input type="checkbox" />
                        <span />
                      </label>
                      <div className="f1 flex-1 min-w-0"><div className="t sm text-sm2">2 × Fresh Mint Lemonade</div></div>
                      <b className="tnum">$9.00</b>
                    </label>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="card">
                    <div className="card-b">
                      <div className="b font-b sm text-sm2 mb-2">Type</div>
                      <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
                        <button className="on" role="tab">Refund (paid)</button>
                        <button role="tab">Void (unpaid item)</button>
                      </Choice>
                      <div className="b font-b sm text-sm2 mt-4 mb-2">Reason</div>
                      <Choice as="div" item=":scope>.chip" className="chips" style={{ flexWrap: "wrap" }}>
                        <button className="chip">Wrong item</button>
                        <button className="chip on">Quality</button>
                        <button className="chip">Customer changed mind</button>
                        <button className="chip">Long wait</button>
                        <button className="chip">Other</button>
                      </Choice>
                      <div className="b font-b sm text-sm2 mt-4 mb-2">Refund to</div>
                      <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
                        <button className="on" role="tab">Original card</button>
                        <button role="tab">Cash</button>
                        <button role="tab">Store credit</button>
                      </Choice>
                      <div className="sumrow tot mt-4">
                        <span>Refund</span>
                        <span>$17.38</span>
                      </div>
                    </div>
                  </div>
                  <div className="card tint">
                    <div className="card-b">
                      <div className="flex items-center gap-2 b font-b sm text-sm2">
                        <Icon name="shield" size={15} />
                        Manager PIN required
                      </div>
                      <div className="pin-dots mt-3" style={{ justifyContent: "flex-start" }}>
                        <i className="on" />
                        <i className="on" />
                        <i className="on" />
                        <i className="on" />
                      </div>
                      <div className="xs ok-t b mt-2">Approved by Jordan Blake</div>
                    </div>
                  </div>
                  <Act as="button" toast="Refund sent to card terminal" className="btn danger solid xl btn-block">
                    <Icon name="undo" size={17} />
                    <span>Refund $17.38</span>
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

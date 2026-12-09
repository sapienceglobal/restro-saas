/* POS · Split payment
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function SplitPayment() {
  return (
    <>
      <div style={{ height: "100%", minHeight: "600px" }}>
        <div className="pos" style={{ position: "relative" }}>
          <nav className="pos-rail">
            <span className="logo" style={{ marginBottom: "14px" }}>S</span>
            <Act as="a" go="/pos/pos-order-builder" className="on">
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
                <div className="b font-b text-md2">Payment · Order #1048</div>
                <div className="xs text-xs2 m text-ink-3">Downtown · Register 1 · Ben Okafor</div>
              </div>
              <span className="badge ok">Online</span>
              <span className="xs text-xs2 m text-ink-3 tnum hide-m">12:42 PM</span>
              <span className="av" style={{ background: "#5A6470" }}>BO</span>
            </div>
            <div className="pos-body">
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <Choice as="div" item=":scope>button" className="seg" role="tablist">
                  <button className="on" role="tab">Split evenly</button>
                  <button role="tab">By seat</button>
                  <button role="tab">By item</button>
                  <button role="tab">Custom amount</button>
                </Choice>
                <div className="ml-auto"><Qty n={2} className="lg" /></div>
              </div>
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                <div className="flex flex-col gap-3">
                  <div className="card">
                    <div className="card-b flex items-center gap-3">
                      <span className="av" style={{ background: "#C2501A" }}>G1</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="b font-b">Guest 1</div>
                        <div className="sm text-sm2 ok-t">Paid · Visa •• 4242</div>
                      </div>
                      <b className="lg text-[18px] tnum">$31.29</b>
                    </div>
                  </div>
                  <div className="card sel">
                    <div className="card-b flex items-center gap-3">
                      <span className="av" style={{ background: "#6B4FD3" }}>G2</span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="b font-b">Guest 2</div>
                        <div className="sm text-sm2 m text-ink-3">Due</div>
                      </div>
                      <b className="lg text-[18px] tnum">$31.28</b>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b">
                      <div className="b font-b sm text-sm2 mb-3">Tender for Guest 2</div>
                      <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
                        <button className="btn xl" style={{ flexDirection: "column", height: "84px", gap: "4px" }}>
                          <Icon name="card" size={24} />
                          <span className="sm text-sm2">Card</span>
                        </button>
                        <button className="btn xl soft" style={{ flexDirection: "column", height: "84px", gap: "4px" }}>
                          <Icon name="cash" size={24} />
                          <span className="sm text-sm2">Cash</span>
                        </button>
                        <button className="btn xl" style={{ flexDirection: "column", height: "84px", gap: "4px" }}>
                          <Icon name="phone" size={24} />
                          <span className="sm text-sm2">Wallet</span>
                        </button>
                        <button className="btn xl" style={{ flexDirection: "column", height: "84px", gap: "4px" }}>
                          <Icon name="gift" size={24} />
                          <span className="sm text-sm2">Gift card</span>
                        </button>
                        <button className="btn xl" style={{ flexDirection: "column", height: "84px", gap: "4px" }}>
                          <Icon name="qr" size={24} />
                          <span className="sm text-sm2">QR pay</span>
                        </button>
                        <button className="btn xl" style={{ flexDirection: "column", height: "84px", gap: "4px" }}>
                          <Icon name="more" size={24} />
                          <span className="sm text-sm2">Other</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-b">
                    <div className="flex items-center justify-between">
                      <span className="m text-ink-3">Cash received</span>
                      <span className="text-[30px] b font-b tnum">$40.00</span>
                    </div>
                    <div className="flex items-center justify-between sm text-sm2 mt-1">
                      <span className="m text-ink-3">Change due</span>
                      <b className="ok-t lg text-[18px]">$8.72</b>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <button className="btn f1 flex-1 min-w-0">$31.28</button>
                      <button className="btn f1 flex-1 min-w-0">$35</button>
                      <button className="btn f1 flex-1 min-w-0 soft">$40</button>
                      <button className="btn f1 flex-1 min-w-0">$50</button>
                    </div>
                    <div className="mt-3">
                      <div className="keypad">
                        <button>1</button>
                        <button>2</button>
                        <button>3</button>
                        <button>4</button>
                        <button>5</button>
                        <button>6</button>
                        <button>7</button>
                        <button>8</button>
                        <button>9</button>
                        <button>.</button>
                        <button>0</button>
                        <button>⌫</button>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Act as="button" go="/pos/receipt-invoice" className="btn primary xl btn-block">
                        <Icon name="check" size={17} />
                        <span>Complete payment</span>
                      </Act>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <aside className="pos-ticket">
            <div className="tk-h">
              <div className="flex items-center justify-between">
                <div>
                  <div className="b font-b text-md2">Order #1048</div>
                  <div className="xs text-xs2 m text-ink-3">Dine-in · Table 4 · 2 guests</div>
                </div>
                <button className="btn sm icon"><Icon name="more" size={15} /></button>
              </div>
              <div className="mt-3">
                <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
                  <button className="on" role="tab">Dine-in</button>
                  <button role="tab">Takeaway</button>
                  <button role="tab">Delivery</button>
                </Choice>
              </div>
            </div>
            <div className="tk-b">
              <Act as="div" go="/pos/pos-modifier-editor" className="tkl" style={{ cursor: "pointer" }}>
                <span className="q">2</span>
                <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                  <div className="sm text-sm2 b font-b">Smash Burger Deluxe</div>
                  <div className="xs text-xs2 m text-ink-3">Double · + Bacon</div>
                </div>
                <b className="sm text-sm2 tnum">$32.00</b>
              </Act>
              <Act as="div" go="/pos/pos-modifier-editor" className="tkl" style={{ cursor: "pointer" }}>
                <span className="q">1</span>
                <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                  <div className="sm text-sm2 b font-b">Butter Chicken Bowl</div>
                  <div className="xs text-xs2 m text-ink-3">Medium spice</div>
                </div>
                <b className="sm text-sm2 tnum">$16.00</b>
              </Act>
              <Act as="div" go="/pos/pos-modifier-editor" className="tkl" style={{ cursor: "pointer" }}>
                <span className="q">1</span>
                <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                  <div className="sm text-sm2 b font-b">Loaded Truffle Fries</div>
                </div>
                <b className="sm text-sm2 tnum">$7.00</b>
              </Act>
              <Act as="div" go="/pos/pos-modifier-editor" className="tkl" style={{ cursor: "pointer" }}>
                <span className="q">2</span>
                <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                  <div className="sm text-sm2 b font-b">Fresh Mint Lemonade</div>
                  <div className="xs text-xs2 m text-ink-3">Less sugar</div>
                </div>
                <b className="sm text-sm2 tnum">$9.00</b>
              </Act>
              <div className="flex items-center gap-2 mt-3">
                <button className="btn sm">
                  <Icon name="edit" size={15} />
                  <span>Note</span>
                </button>
                <Act as="button" go="/pos/pos-discounts" className="btn sm">
                  <Icon name="percent" size={15} />
                  <span>Discount</span>
                </Act>
                <button className="btn sm">
                  <Icon name="user" size={15} />
                  <span>Customer</span>
                </button>
              </div>
            </div>
            <div className="tk-f">
              <div className="sumrow sm text-sm2">
                <span className="text-ink-2">Subtotal</span>
                <span className="tnum">$64.00</span>
              </div>
              <div className="sumrow sm text-sm2">
                <span className="text-ink-2">Discount (10%)</span>
                <span className="tnum ok-t">-$6.40</span>
              </div>
              <div className="sumrow sm text-sm2">
                <span className="text-ink-2">Tax</span>
                <span className="tnum">$4.97</span>
              </div>
              <div className="sumrow tot">
                <span>Total</span>
                <span>$62.57</span>
              </div>
              <div className="grid gap-4 grid-cols-2 mt-3" style={{ gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <Act as="button" toast="KOT sent · Grill, Fryer, Bar" className="btn lg">
                  <Icon name="send" size={17} />
                  <span>Send to kitchen</span>
                </Act>
                <Act as="button" go="/pos/split-payment" className="btn primary lg"><span>Pay $62.57</span></Act>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}

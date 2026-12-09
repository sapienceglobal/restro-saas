/* POS · POS discounts
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function PosDiscounts() {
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
                <div className="b font-b text-md2">New order</div>
                <div className="xs text-xs2 m text-ink-3">Downtown · Register 1 · Ben Okafor</div>
              </div>
              <span className="badge ok">Online</span>
              <div style={{ width: "260px" }} className="hide-m">
                <div className="inp-ic">
                  <Icon name="search" size={17} />
                  <input className="inp" placeholder="Search or scan item" defaultValue="" />
                </div>
              </div>
              <span className="xs text-xs2 m text-ink-3 tnum hide-m">12:42 PM</span>
              <span className="av" style={{ background: "#5A6470" }}>BO</span>
            </div>
            <div className="pos-body">
              <Choice as="div" item=":scope>.chip" className="chips mb-4">
                <button className="chip on" style={{ height: "42px", padding: "0 18px" }}>Popular</button>
                <button className="chip" style={{ height: "42px", padding: "0 18px" }}>Starters</button>
                <button className="chip" style={{ height: "42px", padding: "0 18px" }}>Mains</button>
                <button className="chip" style={{ height: "42px", padding: "0 18px" }}>Pizza</button>
                <button className="chip" style={{ height: "42px", padding: "0 18px" }}>Bowls</button>
                <button className="chip" style={{ height: "42px", padding: "0 18px" }}>Desserts</button>
                <button className="chip" style={{ height: "42px", padding: "0 18px" }}>Drinks</button>
              </Choice>
              <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))", gap: "12px" }}>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Truffle Mushroom Risotto" className="ptile">
                  <div className="ph has-img">
                    <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Truffle Mushroom Risotto</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$18.50</b></div>
                </Act>
                <Act as="div" go="/pos/pos-modifier-editor" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Smash Burger Deluxe</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$14.00</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Wood-fired Margherita" className="ptile">
                  <div className="ph has-img">
                    <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Wood-fired Margherita</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$13.50</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Butter Chicken Bowl" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Butter Chicken Bowl</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$16.00</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" className="ptile oos">
                  <div className="ph has-img"><img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Salmon Poke Bowl</div>
                  <div className="flex items-center justify-between">
                    <b className="sm text-sm2">$17.25</b>
                    <span className="badge bad nd">86</span>
                  </div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Spicy Miso Ramen" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Spicy Miso Ramen</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$15.00</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Tacos al Pastor" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Tacos al Pastor</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$12.00</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Crispy Falafel Wrap" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/healthy/d8.jpg" alt="Crispy Falafel Wrap" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Crispy Falafel Wrap</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$11.00</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Loaded Truffle Fries" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Loaded Truffle Fries</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$7.00</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Classic Tiramisu" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Classic Tiramisu</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$8.50</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Iced Matcha Latte" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Iced Matcha Latte</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$5.50</b></div>
                </Act>
                <Act as="div" go="/pos/pos-order-builder" toast="Added Fresh Mint Lemonade" className="ptile">
                  <div className="ph has-img"><img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" /></div>
                  <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>Fresh Mint Lemonade</div>
                  <div className="flex items-center justify-between"><b className="sm text-sm2">$4.50</b></div>
                </Act>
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
          <div style={{ position: "absolute", inset: "0", background: "rgba(18,22,26,.45)", display: "grid", placeItems: "center", zIndex: "20", padding: "20px" }}>
            <div className="card" style={{ width: "min(520px,100%)", maxHeight: "100%", overflow: "auto", boxShadow: "var(--sh-3)", borderRadius: "22px" }}>
              <div className="dr-h">
                <h3>Apply discount</h3>
                <Act as="button" go="/pos/pos-order-builder" className="ibtn"><Icon name="x" size={18} /></Act>
              </div>
              <div className="dr-b">
                <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="opt text-center on">
                    <div className="lg text-[18px] b font-b">10%</div>
                    <div className="xs text-xs2 m text-ink-3">Staff meal</div>
                  </div>
                  <div className="opt text-center">
                    <div className="lg text-[18px] b font-b">15%</div>
                    <div className="xs text-xs2 m text-ink-3">Loyalty Gold</div>
                  </div>
                  <div className="opt text-center">
                    <div className="lg text-[18px] b font-b">$5</div>
                    <div className="xs text-xs2 m text-ink-3">Service recovery</div>
                  </div>
                  <div className="opt text-center">
                    <div className="lg text-[18px] b font-b">20%</div>
                    <div className="xs text-xs2 m text-ink-3">Manager comp</div>
                  </div>
                  <div className="opt text-center">
                    <div className="lg text-[18px] b font-b">BOGO</div>
                    <div className="xs text-xs2 m text-ink-3">Pizza Tuesday</div>
                  </div>
                  <div className="opt text-center">
                    <div className="lg text-[18px] b font-b">Custom</div>
                    <div className="xs text-xs2 m text-ink-3">Enter amount</div>
                  </div>
                </Choice>
                <div className="mt-4">
                  <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
                    <button className="on" role="tab">Whole order</button>
                    <button role="tab">Selected item</button>
                  </Choice>
                </div>
                <div className="card tint mt-4 p-4">
                  <div className="flex items-center gap-2 b font-b sm text-sm2">
                    <Icon name="lock" size={15} />
                    Manager approval required (over 15%)
                  </div>
                  <div className="pin-dots mt-3" style={{ justifyContent: "flex-start" }}>
                    <i className="on" />
                    <i className="on" />
                    <i className="on" />
                    <i />
                  </div>
                </div>
              </div>
              <div className="dr-f">
                <Act as="button" go="/pos/pos-order-builder" className="btn ghost lg"><span>Cancel</span></Act>
                <Act as="button" go="/pos/pos-order-builder" toast="Discount applied" className="btn primary lg">
                  <span>Apply −$6.40</span>
                </Act>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

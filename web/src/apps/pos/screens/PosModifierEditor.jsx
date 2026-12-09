/* POS · POS modifier editor
   Converted from the HTML design (assets/js/screens/pos.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function PosModifierEditor() {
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
              <Act as="div" go="/pos/pos-modifier-editor" className="tkl sel" style={{ cursor: "pointer" }}>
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
            <div className="card" style={{ width: "min(560px,100%)", maxHeight: "100%", overflow: "auto", boxShadow: "var(--sh-3)", borderRadius: "22px" }}>
              <div className="dr-h">
                <div className="flex items-center gap-3">
                  <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px" }}>
                    <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                  </div>
                  <div>
                    <h3>Smash Burger Deluxe</h3>
                    <div className="sm text-sm2 m text-ink-3">$14.00 · line 1</div>
                  </div>
                </div>
                <Act as="button" go="/pos/pos-order-builder" className="ibtn"><Icon name="x" size={18} /></Act>
              </div>
              <div className="dr-b flex flex-col gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <b className="sm text-sm2">Size</b>
                    <span className="badge bad nd">Required</span>
                  </div>
                  <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
                    <button className="btn lg">Single</button>
                    <button className="btn lg soft">Double +$3</button>
                    <button className="btn lg">Triple +$6</button>
                  </div>
                </div>
                <div>
                  <b className="sm text-sm2">Extras</b>
                  <div className="grid gap-4 grid-cols-3 mt-2" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
                    <button className="btn lg soft">Cheese</button>
                    <button className="btn lg soft">Bacon +2.50</button>
                    <button className="btn lg">Egg +1.75</button>
                    <button className="btn lg disabled">Avocado</button>
                    <button className="btn lg">Jalapeño +0.75</button>
                    <button className="btn lg">Pickles</button>
                  </div>
                </div>
                <div>
                  <b className="sm text-sm2">Remove</b>
                  <Choice as="div" item=":scope>.chip" multi className="chips mt-2">
                    <button className="chip on">No onion</button>
                    <button className="chip">No sauce</button>
                    <button className="chip">No pickles</button>
                    <button className="chip">No bun (lettuce)</button>
                  </Choice>
                </div>
                <div className="flex items-center gap-3">
                  <b className="sm text-sm2">Qty</b>
                  <Qty n={2} className="lg" />
                  <div className="f1 flex-1 min-w-0" />
                  <div className="xs text-xs2 m text-ink-3">Course</div>
                  <Choice as="div" item=":scope>button" className="seg" role="tablist">
                    <button className="on" role="tab">1</button>
                    <button role="tab">2</button>
                    <button role="tab">3</button>
                  </Choice>
                </div>
              </div>
              <div className="dr-f">
                <button className="btn danger lg">
                  <Icon name="trash" size={17} />
                  <span>Remove line</span>
                </button>
                <Act as="button" go="/pos/pos-order-builder" className="btn primary lg">
                  <Icon name="check" size={17} />
                  <span>Update · $32.00</span>
                </Act>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

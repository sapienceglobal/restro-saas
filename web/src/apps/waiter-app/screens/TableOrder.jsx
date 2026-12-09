/* Waiter app · Table order
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function TableOrder() {
  return (
    <>
      <div className="ps">
        <div className="ps-sb">
          <span>9:41</span>
          <span className="r">
            <Icon name="signal" size={16} />
            <Icon name="wifi" size={16} />
            <Icon name="battery" size={22} />
          </span>
        </div>
        <div className="ps-h">
          <Act as="button" go="/waiter-app/table-map" className="hb" aria-label="Back"><Icon name="chevL" size={20} /></Act>
          <h2>Table 4 · 4 guests</h2>
          <span className="sm text-sm2 b font-b">$78.00</span>
        </div>
        <div className="ps-b">
          <div className="flex items-center gap-2 mb-3">
            <Choice as="div" item=":scope>button" className="seg" role="tablist">
              <button className="on" role="tab">Seat 1</button>
              <button role="tab">Seat 2</button>
              <button role="tab">Seat 3</button>
              <button role="tab">Seat 4</button>
              <button role="tab">Table</button>
            </Choice>
          </div>
          <div className="xs b m text-ink-3 uppercase tracking-[.06em] mt-3 mb4">Course 1 · Starters</div>
          <div className="mrow" style={{ padding: "10px 0" }}>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">1 × Tacos al Pastor</div>
              <div className="xs text-xs2 m text-ink-3">Seat 2</div>
            </div>
            <span className="badge ok">Served</span>
          </div>
          <div className="mrow" style={{ padding: "10px 0" }}>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">1 × Loaded Truffle Fries</div>
              <div className="xs text-xs2 m text-ink-3">Seat 2</div>
            </div>
            <span className="badge ok">Served</span>
          </div>
          <div className="xs b m text-ink-3 uppercase tracking-[.06em] mt-3 mb4">Course 2 · Mains</div>
          <div className="mrow" style={{ padding: "10px 0" }}>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">1 × Butter Chicken Bowl</div>
              <div className="xs text-xs2 m text-ink-3">Seat 2</div>
            </div>
            <span className="badge warn">Preparing</span>
          </div>
          <div className="mrow" style={{ padding: "10px 0" }}>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">1 × Spicy Miso Ramen</div>
              <div className="xs text-xs2 m text-ink-3">Seat 2</div>
            </div>
            <span className="badge warn">Preparing</span>
          </div>
          <div className="xs b m text-ink-3 uppercase tracking-[.06em] mt-3 mb4">Course 3 · Dessert</div>
          <div className="mrow" style={{ padding: "10px 0" }}>
            <div className="ph has-img" style={{ width: "40px", height: "40px", fontSize: "20px", borderRadius: "10px" }}>
              <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
            </div>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">2 × Classic Tiramisu</div>
              <div className="xs text-xs2 m text-ink-3">Seat 1, 3</div>
            </div>
            <span className="badge warn">Paused</span>
          </div>
          <div className="card tint mt-3">
            <div className="card-b" style={{ padding: "12px" }}>
              <div className="xs b mb-2">New (not sent)</div>
              <div className="flex items-center justify-between sm text-sm2">
                <span>1 × Iced Matcha Latte · Seat 1</span>
                <b>$5.50</b>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Quick add</h3>
          </div>
          <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            <Act as="div" toast="Added Classic Tiramisu" className="ptile" style={{ padding: "6px" }}>
              <div className="ph has-img" style={{ height: "56px", fontSize: "28px" }}>
                <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
              </div>
              <div className="xs b trunc">Classic Tiramisu</div>
            </Act>
            <Act as="div" toast="Added Iced Matcha Latte" className="ptile" style={{ padding: "6px" }}>
              <div className="ph has-img" style={{ height: "56px", fontSize: "28px" }}>
                <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
              </div>
              <div className="xs b trunc">Iced Matcha Latte</div>
            </Act>
            <Act as="div" toast="Added Fresh Mint Lemonade" className="ptile" style={{ padding: "6px" }}>
              <div className="ph has-img" style={{ height: "56px", fontSize: "28px" }}>
                <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
              </div>
              <div className="xs b trunc">Fresh Mint Lemonade</div>
            </Act>
            <Act as="div" toast="Added Truffle Mushroom Risotto" className="ptile" style={{ padding: "6px" }}>
              <div className="ph has-img" style={{ height: "56px", fontSize: "28px" }}>
                <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
              </div>
              <div className="xs b trunc">Truffle Mushroom Risotto</div>
            </Act>
            <Act as="div" toast="Added Smash Burger Deluxe" className="ptile" style={{ padding: "6px" }}>
              <div className="ph has-img" style={{ height: "56px", fontSize: "28px" }}>
                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
              </div>
              <div className="xs b trunc">Smash Burger Deluxe</div>
            </Act>
            <Act as="div" toast="Added Wood-fired Margherita" className="ptile" style={{ padding: "6px" }}>
              <div className="ph has-img" style={{ height: "56px", fontSize: "28px" }}>
                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
              </div>
              <div className="xs b trunc">Wood-fired Margherita</div>
            </Act>
          </div>
        </div>
        <div className="ps-f">
          <div className="flex items-center gap-2">
            <Act as="button" go="/waiter-app/course-firing" className="btn lg f1 flex-1 min-w-0">
              <Icon name="flame" size={17} />
              <span>Fire course</span>
            </Act>
            <Act as="button" toast="Sent to Bar" className="btn primary lg f1 flex-1 min-w-0">
              <Icon name="send" size={17} />
              <span>Send (1)</span>
            </Act>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/waiter-app/table-map">
            <Icon name="table" size={23} />
            Tables
          </Act>
          <Act as="a" go="/waiter-app/table-order" className="on">
            <Icon name="bag" size={23} />
            Order
          </Act>
          <Act as="a" go="/waiter-app/table-payment">
            <Icon name="card" size={23} />
            Pay
          </Act>
          <Act as="a" go="/waiter-app/waiter-login">
            <Icon name="user" size={23} />
            Shift
          </Act>
        </nav>
      </div>
    </>
  );
}

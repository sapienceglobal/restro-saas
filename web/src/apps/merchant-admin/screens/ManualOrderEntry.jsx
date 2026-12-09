/* Merchant Admin · Manual order entry
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function ManualOrderEntry() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>New phone order</h1>
          <div className="sub">Create an order on behalf of a customer</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn ghost"><span>Cancel</span></button>
          <button className="btn">
            <Icon name="link" size={17} />
            <span>Send payment link</span>
          </button>
          <Act as="button" toast="Order SR-10493 created" className="btn primary">
            <Icon name="check" size={17} />
            <span>Place order</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Customer</h3></div></div>
            <div className="card-b">
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                <div className="field">
                  <label>Phone</label>
                  <div className="inp-ic">
                    <Icon name="call" size={17} />
                    <input className="inp" placeholder="" defaultValue="+1 415 555 0177" />
                  </div>
                </div>
                <div className="field">
                  <label>Name</label>
                  <input className="inp" type="text" placeholder="" defaultValue="Daniel Kim" />
                </div>
              </div>
              <div className="mt-3">
                <div className="alert pri">
                  <Icon name="user" size={18} />
                  <div className="f1 flex-1 min-w-0">
                    <b>Returning customer</b>
                    6 previous orders · usual: Spicy Miso Ramen, Iced Matcha
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Service</h3></div></div>
            <div className="card-b">
              <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
                <button role="tab">Delivery</button>
                <button className="on" role="tab">Pickup</button>
                <button role="tab">Dine-in</button>
              </Choice>
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-3">
                <div className="field">
                  <label>Pickup time</label>
                  <select className="sel">
                    <option>ASAP (15 min)</option>
                    <option>12:30 PM</option>
                    <option>12:45 PM</option>
                    <option>1:00 PM</option>
                  </select>
                </div>
                <div className="field">
                  <label>Location</label>
                  <select className="sel">
                    <option>Downtown</option>
                    <option>Riverside</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Add items</h3></div></div>
            <div className="card-b">
              <div className="inp-ic">
                <Icon name="search" size={17} />
                <input className="inp" placeholder="Search menu…" defaultValue="" />
              </div>
              <div className="grid gap-4 auto-s mt-3">
                <Act as="div" toast="Added Truffle Mushroom Risotto" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Truffle Mushroom Risotto</div>
                  <div className="xs text-xs2 m text-ink-3">$18.50</div>
                </Act>
                <Act as="div" toast="Added Smash Burger Deluxe" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Smash Burger Deluxe</div>
                  <div className="xs text-xs2 m text-ink-3">$14.00</div>
                </Act>
                <Act as="div" toast="Added Wood-fired Margherita" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Wood-fired Margherita</div>
                  <div className="xs text-xs2 m text-ink-3">$13.50</div>
                </Act>
                <Act as="div" toast="Added Butter Chicken Bowl" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Butter Chicken Bowl</div>
                  <div className="xs text-xs2 m text-ink-3">$16.00</div>
                </Act>
                <Act as="div" toast="Added Salmon Poke Bowl" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Salmon Poke Bowl</div>
                  <div className="xs text-xs2 m text-ink-3">$17.25</div>
                </Act>
                <Act as="div" toast="Added Spicy Miso Ramen" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Spicy Miso Ramen</div>
                  <div className="xs text-xs2 m text-ink-3">$15.00</div>
                </Act>
                <Act as="div" toast="Added Tacos al Pastor" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Tacos al Pastor</div>
                  <div className="xs text-xs2 m text-ink-3">$12.00</div>
                </Act>
                <Act as="div" toast="Added Crispy Falafel Wrap" className="ptile">
                  <div className="ph has-img" style={{ height: "70px", fontSize: "34px" }}>
                    <img src="/img/themes/healthy/d8.jpg" alt="Crispy Falafel Wrap" loading="lazy" />
                  </div>
                  <div className="sm text-sm2 b font-b trunc">Crispy Falafel Wrap</div>
                  <div className="xs text-xs2 m text-ink-3">$11.00</div>
                </Act>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Order summary</h3></div></div>
          <div className="card-b">
            <div className="mrow">
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b sm text-sm2">Spicy Miso Ramen</div>
                <div className="xs text-xs2 m text-ink-3">$15.00</div>
              </div>
              <Qty n={1} />
            </div>
            <div className="mrow">
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b sm text-sm2">Iced Matcha Latte</div>
                <div className="xs text-xs2 m text-ink-3">$5.50</div>
              </div>
              <Qty n={2} />
            </div>
            <div className="mt-3">
              <div className="sumrow">
                <span className="text-ink-2">Subtotal</span>
                <span>$26.00</span>
              </div>
              <div className="sumrow">
                <span className="text-ink-2">Tax</span>
                <span>$2.24</span>
              </div>
              <div className="sumrow tot">
                <span>Total</span>
                <span>$28.24</span>
              </div>
            </div>
            <div className="mt-4">
              <div className="field">
                <label>Payment</label>
                <select className="sel">
                  <option>Pay at pickup</option>
                  <option>Send payment link (SMS)</option>
                  <option>Card on file •• 1881</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

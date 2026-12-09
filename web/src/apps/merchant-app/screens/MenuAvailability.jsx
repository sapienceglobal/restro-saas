/* Merchant app · Menu availability
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function MenuAvailability() {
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
          <h2>Menu</h2>
          <Act as="button" go="/merchant-app/branch-selector" className="ctx-btn" style={{ height: "34px", fontSize: "12px" }}>
            <Icon name="store" size={14} />
            Downtown
            <Icon name="chevD" size={13} />
          </Act>
        </div>
        <div className="ps-b">
          <div className="inp-ic">
            <Icon name="search" size={17} />
            <input className="inp" placeholder="Search items" defaultValue="" />
          </div>
          <Choice as="div" item=":scope>.chip" className="chips mt-3">
            <button className="chip on">All</button>
            <button className="chip">Off (2)</button>
            <button className="chip">Mains</button>
            <button className="chip">Drinks</button>
          </Choice>
          <div className="mt-2">
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Truffle Mushroom Risotto</div>
                <div className="xs bad-t b">Off until close</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Smash Burger Deluxe</div>
                <div className="xs text-xs2 m text-ink-3">$14.00</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Wood-fired Margherita</div>
                <div className="xs text-xs2 m text-ink-3">$13.50</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Butter Chicken Bowl</div>
                <div className="xs text-xs2 m text-ink-3">$16.00</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Salmon Poke Bowl</div>
                <div className="xs bad-t b">Off until close</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Spicy Miso Ramen</div>
                <div className="xs text-xs2 m text-ink-3">$15.00</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="mrow" style={{ padding: "10px 0" }}>
              <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "22px", borderRadius: "10px" }}>
                <img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="sm text-sm2 b font-b trunc">Tacos al Pastor</div>
                <div className="xs text-xs2 m text-ink-3">$12.00</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/merchant-app/dashboard">
            <Icon name="home" size={23} />
            Today
          </Act>
          <Act as="a" go="/merchant-app/incoming-orders">
            <Icon name="bag" size={23} />
            Orders
            <span className="pill-count">3</span>
          </Act>
          <Act as="a" go="/merchant-app/menu-availability" className="on">
            <Icon name="book" size={23} />
            Menu
          </Act>
          <Act as="a" go="/merchant-app/daily-sales">
            <Icon name="chart" size={23} />
            Reports
          </Act>
          <Act as="a" go="/merchant-app/profile-permissions">
            <Icon name="user" size={23} />
            Me
          </Act>
        </nav>
      </div>
    </>
  );
}

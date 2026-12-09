/* Merchant Admin · Combo / meal deals
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function ComboMealDeals() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>{"Combos & meal deals"}</h1>
          <div className="sub">Bundle items with slot-based choices</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New combo</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="b font-b text-md2">Burger Meal</div>
              <span className="badge ok">Active</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">3 slots · Save $4.00</div>
            <div className="flex items-center justify-between mt-3">
              <span className="price lg text-[18px]">$18.50</span>
              <button className="btn sm">
                <Icon name="edit" size={15} />
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="b font-b text-md2">Ramen Night for 2</div>
              <span className="badge ok">Active</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">3 slots · Save $5.50</div>
            <div className="flex items-center justify-between mt-3">
              <span className="price lg text-[18px]">$34.00</span>
              <button className="btn sm">
                <Icon name="edit" size={15} />
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="b font-b text-md2">Lunch Bowl Deal</div>
              <span className="badge warn">Scheduled</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">2 slots · Mon–Fri 11–3</div>
            <div className="flex items-center justify-between mt-3">
              <span className="price lg text-[18px]">$15.00</span>
              <button className="btn sm">
                <Icon name="edit" size={15} />
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-1.5 mb-3">
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
              </div>
              <div className="ph has-img" style={{ width: "52px", height: "52px", fontSize: "26px", borderRadius: "12px" }}>
                <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="b font-b text-md2">Family Pizza Box</div>
              <span className="badge warn">Draft</span>
            </div>
            <div className="sm text-sm2 m text-ink-3">4 slots · Save $9.00</div>
            <div className="flex items-center justify-between mt-3">
              <span className="price lg text-[18px]">$42.00</span>
              <button className="btn sm">
                <Icon name="edit" size={15} />
                <span>Edit</span>
              </button>
            </div>
          </div>
        </div>
        <div className="card col-span-2 mob:col-span-1">
          <div className="card-h"><h3>Combo builder · Burger Meal</h3></div>
          <div className="card-b">
            <div className="srow">
              <span className="sq n">1</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Main</div>
                <div className="d">Smash Burger Deluxe (Single/Double)</div>
              </div>
              <span className="tag">Fixed item</span>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="sq n">2</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Side</div>
                <div className="d">Truffle Fries, Side Salad, Onion Rings</div>
              </div>
              <span className="tag">Choose 1 of 3</span>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
            <div className="srow">
              <span className="sq n">3</span>
              <div className="f1 flex-1 min-w-0">
                <div className="t">Drink</div>
                <div className="d">Any soft drink or lemonade</div>
              </div>
              <span className="tag">Choose 1 of 3</span>
              <button className="btn sm ghost icon"><Icon name="edit" size={15} /></button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Merchant Admin · Availability / stock-out
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function AvailabilityStockOut() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Availability</h1>
          <div className="sub">Mark items unavailable (86) per location — syncs to all channels in seconds</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="refresh" size={17} />
            <span>Restore all at close</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Unavailable (3)</button>
            <button className="chip">Low stock</button>
          </Choice>
          <div className="ml-auto flex items-center gap-2 flex-wrap">
            <button className="btn sm">
              <Icon name="filter" size={15} />
              <span>Filters</span>
            </button>
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
          </div>
        </div>
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Downtown</th>
                  <th>Riverside</th>
                  <th>Airport T2</th>
                  <th>Auto-restore</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Truffle Mushroom Risotto</div>
                        <div className="s">Mains · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </td>
                  <td>
                    <select className="sel sm" defaultValue="End of day">
                      <option>End of day</option>
                      <option>In 1 hour</option>
                      <option>Tomorrow open</option>
                      <option>Manually</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Smash Burger Deluxe</div>
                        <div className="s">Mains</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Wood-fired Margherita</div>
                        <div className="s">Pizza · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Butter Chicken Bowl</div>
                        <div className="s">Bowls</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Salmon Poke Bowl</div>
                        <div className="s">Bowls</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </td>
                  <td>
                    <select className="sel sm" defaultValue="End of day">
                      <option>End of day</option>
                      <option>In 1 hour</option>
                      <option>Tomorrow open</option>
                      <option>Manually</option>
                    </select>
                  </td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Spicy Miso Ramen</div>
                        <div className="s">Mains</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/mexican/d1.jpg" alt="Tacos al Pastor" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Tacos al Pastor</div>
                        <div className="s">Starters</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/healthy/d8.jpg" alt="Crispy Falafel Wrap" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Crispy Falafel Wrap</div>
                        <div className="s">Starters · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/burger/d3.jpg" alt="Loaded Truffle Fries" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Loaded Truffle Fries</div>
                        <div className="s">Starters · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Classic Tiramisu</div>
                        <div className="s">Desserts · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Iced Matcha Latte</div>
                        <div className="s">Drinks · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
                <tr>
                  <td>
                    <div className="cell">
                      <div className="ph has-img" style={{ width: "44px", height: "44px", fontSize: "24px", borderRadius: "10px" }}>
                        <img src="/img/themes/bbq/d8.jpg" alt="Fresh Mint Lemonade" loading="lazy" />
                      </div>
                      <div className="f1 flex-1 min-w-0">
                        <div className="t trunc">Fresh Mint Lemonade</div>
                        <div className="s">Drinks · Veg</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                  <td><span className="m text-ink-3">—</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

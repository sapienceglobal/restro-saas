/* Merchant Admin · Menu items
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function MenuItems() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Menu items</h1>
          <div className="sub">52 items across 7 categories</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" go="/merchant-admin/menu-import-export" className="btn">
            <Icon name="upload" size={17} />
            <span>Import</span>
          </Act>
          <Act as="button" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add item</span>
          </Act>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search items, SKU…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Available</button>
            <button className="chip">Out of stock</button>
            <button className="chip">Draft</button>
            <button className="chip">Hidden</button>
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
          <div className="bulk">
            <b data-count>0</b>
            {" selected"}
            <span className="f1 flex-1 min-w-0" />
            <button className="btn sm"><span>Mark unavailable</span></button>
            <button className="btn sm"><span>Change category</span></button>
            <button className="btn sm"><span>Adjust price</span></button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                  <th>Item</th>
                  <th>Category</th>
                  <th className="num">Price</th>
                  <th>Channels</th>
                  <th>Status</th>
                  <th className="num">Sold (30d)</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Mains</td>
                  <td className="num">$18.50</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge bad">Out of stock</span></td>
                  <td className="num">412</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Mains</td>
                  <td className="num">$14.00</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">988</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Pizza</td>
                  <td className="num">$13.50</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">760</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Bowls</td>
                  <td className="num">$16.00</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">845</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Bowls</td>
                  <td className="num">$17.25</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge bad">Out of stock</span></td>
                  <td className="num">534</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Mains</td>
                  <td className="num">$15.00</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">621</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Starters</td>
                  <td className="num">$12.00</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">488</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Starters</td>
                  <td className="num">$11.00</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge warn">Draft</span></td>
                  <td className="num">302</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Starters</td>
                  <td className="num">$7.00</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">1,104</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Desserts</td>
                  <td className="num">$8.50</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">377</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Drinks</td>
                  <td className="num">$5.50</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">690</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "Edit item", body: (
  <>
    <div className="form">
      <div className="ph has-img" style={{ height: "160px", fontSize: "80px" }}>
        <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
      </div>
      <div className="field req">
        <label>Name</label>
        <input className="inp" type="text" placeholder="" defaultValue="Smash Burger Deluxe" />
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Category</label>
          <select className="sel" defaultValue="Mains">
            <option>Popular</option>
            <option>Starters</option>
            <option>Mains</option>
            <option>Pizza</option>
            <option>Bowls</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </div>
        <div className="field">
          <label>Base price</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="14.00" />
          </div>
        </div>
      </div>
      <div className="field">
        <label>Description</label>
        <textarea className="ta" rows="3" placeholder="" defaultValue="Double smashed patty, aged cheddar, house pickles, brioche bun" />
      </div>
      <div className="field">
        <label>Modifier groups</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Add extras</button>
          <button className="chip on">Choose your sauce</button>
          <button className="chip">Remove ingredients</button>
          <button className="chip">+ Add</button>
        </Choice>
      </div>
      <div className="field">
        <label>{"Dietary & allergens"}</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Contains gluten</button>
          <button className="chip on">Dairy</button>
          <button className="chip on">Egg</button>
          <button className="chip">Nuts</button>
          <button className="chip">Vegetarian</button>
          <button className="chip">Halal</button>
        </Choice>
      </div>
      <div className="field">
        <label>Channels</label>
        <Choice as="div" item=":scope>.chip" multi className="chips">
          <button className="chip on">Website</button>
          <button className="chip on">App</button>
          <button className="chip on">POS</button>
          <button className="chip on">QR</button>
          <button className="chip on">Uber Eats</button>
          <button className="chip">DoorDash</button>
        </Choice>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0"><div className="t">Featured on homepage</div></div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
      <div className="srow">
        <div className="f1 flex-1 min-w-0">
          <div className="t">Track inventory</div>
          <div className="d">Linked to recipe “Smash Burger v3”</div>
        </div>
        <label className="tg">
          <input type="checkbox" defaultChecked />
          <i />
        </label>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Item saved · catalog v128 published" close className="btn primary">
      <Icon name="check" size={17} />
      <span>{"Save & publish"}</span>
    </Act>
  </>
) }} className="clickable">
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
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
                  <td>Drinks</td>
                  <td className="num">$4.50</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <span className="m text-ink-3" title="globe"><Icon name="globe" size={15} /></span>
                      <span className="m text-ink-3" title="phone"><Icon name="phone" size={15} /></span>
                      <span className="m text-ink-3" title="monitor"><Icon name="monitor" size={15} /></span>
                      <span className="m text-ink-3" title="qr"><Icon name="qr" size={15} /></span>
                    </div>
                  </td>
                  <td><span className="badge ok">Available</span></td>
                  <td className="num">540</td>
                  <td><button className="btn sm ghost icon"><Icon name="more" size={15} /></button></td>
                </Act>
              </tbody>
            </table>
          </div>
          <div className="pager">
            <span>Showing 1–12 of 52</span>
            <div className="flex items-center gap-1.5">
              <button className="btn sm icon" aria-label="Previous"><Icon name="chevL" size={15} /></button>
              <button className="btn sm icon" aria-label="Next"><Icon name="chevR" size={15} /></button>
            </div>
          </div>
        </TableX>
      </div>
    </>
  );
}

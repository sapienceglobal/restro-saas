/* Merchant Admin · Modifier groups
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function ModifierGroups() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Modifier groups</h1>
          <div className="sub">14 groups · reused across 38 items</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New group</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[260px_minmax(0,1fr)] mob:grid-cols-1">
        <div className="card !p-0">
          <div className="card-b">
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Choose your sauce</span>
              <span className="xs text-xs2 m text-ink-3">12</span>
            </div>
            <div className="sdr-i on">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Add extras</span>
              <span className="xs text-xs2 m text-ink-3">9</span>
            </div>
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Spice level</span>
              <span className="xs text-xs2 m text-ink-3">6</span>
            </div>
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Bread choice</span>
              <span className="xs text-xs2 m text-ink-3">4</span>
            </div>
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Milk options</span>
              <span className="xs text-xs2 m text-ink-3">8</span>
            </div>
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Pizza crust</span>
              <span className="xs text-xs2 m text-ink-3">3</span>
            </div>
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Remove ingredients</span>
              <span className="xs text-xs2 m text-ink-3">15</span>
            </div>
            <div className="sdr-i">
              <Icon name="sliders" size={16} />
              <span className="f1 flex-1 min-w-0">Drink size</span>
              <span className="xs text-xs2 m text-ink-3">10</span>
            </div>
          </div>
        </div>
        <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
          <div className="card">
            <div className="card-h">
              <div><h3>Add extras</h3></div>
              <div className="flex items-center gap-2">
                <button className="btn sm ghost">
                  <Icon name="link" size={15} />
                  <span>Used in 9 items</span>
                </button>
              </div>
            </div>
            <div className="card-b">
              <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                <div className="field">
                  <label>Min selections</label>
                  <input className="inp" type="number" placeholder="" defaultValue="0" />
                </div>
                <div className="field">
                  <label>Max selections</label>
                  <input className="inp" type="number" placeholder="" defaultValue="4" />
                </div>
                <div className="field">
                  <label>Free selections</label>
                  <input className="inp" type="number" placeholder="" defaultValue="1" />
                </div>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Required</div>
                  <div className="d">Customer must choose before adding to cart</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
              <div className="dvd" />
              <TableX>
                <div className="tbl-wrap">
                  <table className="tbl compact">
                    <thead>
                      <tr>
                        <th>Option</th>
                        <th className="num">Price</th>
                        <th>Default</th>
                        <th>Stock</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Extra cheese</td>
                        <td className="num">+$1.50</td>
                        <td>
                          <label className="ck">
                            <input type="checkbox" defaultChecked />
                            <span />
                          </label>
                        </td>
                        <td><span className="badge ok">Available</span></td>
                        <td><button className="btn xs ghost icon"><Icon name="trash" size={15} /></button></td>
                      </tr>
                      <tr>
                        <td>Bacon</td>
                        <td className="num">+$2.50</td>
                        <td>
                          <label className="ck">
                            <input type="checkbox" />
                            <span />
                          </label>
                        </td>
                        <td><span className="badge ok">Available</span></td>
                        <td><button className="btn xs ghost icon"><Icon name="trash" size={15} /></button></td>
                      </tr>
                      <tr>
                        <td>Fried egg</td>
                        <td className="num">+$1.75</td>
                        <td>
                          <label className="ck">
                            <input type="checkbox" />
                            <span />
                          </label>
                        </td>
                        <td><span className="badge ok">Available</span></td>
                        <td><button className="btn xs ghost icon"><Icon name="trash" size={15} /></button></td>
                      </tr>
                      <tr>
                        <td>Avocado</td>
                        <td className="num">+$2.25</td>
                        <td>
                          <label className="ck">
                            <input type="checkbox" />
                            <span />
                          </label>
                        </td>
                        <td><span className="badge bad">Out of stock</span></td>
                        <td><button className="btn xs ghost icon"><Icon name="trash" size={15} /></button></td>
                      </tr>
                      <tr>
                        <td>Jalapeños</td>
                        <td className="num">+$0.75</td>
                        <td>
                          <label className="ck">
                            <input type="checkbox" />
                            <span />
                          </label>
                        </td>
                        <td><span className="badge ok">Available</span></td>
                        <td><button className="btn xs ghost icon"><Icon name="trash" size={15} /></button></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </TableX>
              <div className="mt-3">
                <button className="btn sm">
                  <Icon name="plus" size={15} />
                  <span>Add option</span>
                </button>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Customer preview</h3></div></div>
            <div className="card-b">
              <div className="mod-g">
                <div className="mh">
                  <div>
                    <div className="b font-b">Add extras</div>
                    <div className="xs text-xs2 m text-ink-3">Choose up to 4 · 1 free</div>
                  </div>
                  <span className="badge nd">Optional</span>
                </div>
                <label className="mod-o">
                  <label className="ck">
                    <input type="checkbox" defaultChecked />
                    <span />
                  </label>
                  <span>Extra cheese</span>
                  <span className="p">Free</span>
                </label>
                <label className="mod-o">
                  <label className="ck">
                    <input type="checkbox" defaultChecked />
                    <span />
                  </label>
                  <span>Bacon</span>
                  <span className="p">+$2.50</span>
                </label>
                <label className="mod-o">
                  <label className="ck">
                    <input type="checkbox" />
                    <span />
                  </label>
                  <span>Fried egg</span>
                  <span className="p">+$1.75</span>
                </label>
                <label className="mod-o">
                  <label className="ck">
                    <input type="checkbox" />
                    <span />
                  </label>
                  <span className="m text-ink-3">Avocado</span>
                  <span className="p">Sold out</span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

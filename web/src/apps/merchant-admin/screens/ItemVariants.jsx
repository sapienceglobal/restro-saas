/* Merchant Admin · Item variants
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function ItemVariants() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Menu
            <Icon name="chevR" size={12} />
            Items
            <Icon name="chevR" size={12} />
            Smash Burger Deluxe
          </div>
          <h1>{"Variants & price lists"}</h1>
          <div className="sub">Smash Burger Deluxe</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" toast="Variants saved" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,3fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card flush">
          <div className="card-h">
            <div><h3>Variants</h3></div>
            <div className="flex items-center gap-2">
              <Choice as="div" item=":scope>button" className="seg" role="tablist">
                <button className="on" role="tab">Size</button>
                <button role="tab">Portion</button>
                <button role="tab">Crust</button>
              </Choice>
            </div>
          </div>
          <div className="card-b flush">
            <TableX>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Variant</th>
                      <th>SKU</th>
                      <th className="num">Base price</th>
                      <th className="num">Downtown</th>
                      <th className="num">Airport T2</th>
                      <th className="num">Delivery apps</th>
                      <th>Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Single</b></td>
                      <td><span className="font-[family-name:var(--mono)] text-sm2">BRG-S</span></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "90px" }} defaultValue="11.00" /></td>
                      <td className="num">$11.00</td>
                      <td className="num">$13.50</td>
                      <td className="num">$12.65</td>
                      <td>
                        <label className="ck">
                          <input type="radio" name="def" />
                          <span />
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td><b>Double</b></td>
                      <td><span className="font-[family-name:var(--mono)] text-sm2">BRG-D</span></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "90px" }} defaultValue="14.00" /></td>
                      <td className="num">$14.00</td>
                      <td className="num">$16.50</td>
                      <td className="num">$16.10</td>
                      <td>
                        <label className="ck">
                          <input type="radio" name="def" defaultChecked />
                          <span />
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td><b>Triple</b></td>
                      <td><span className="font-[family-name:var(--mono)] text-sm2">BRG-T</span></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "90px" }} defaultValue="17.00" /></td>
                      <td className="num">$17.00</td>
                      <td className="num">$19.50</td>
                      <td className="num">$19.55</td>
                      <td>
                        <label className="ck">
                          <input type="radio" name="def" />
                          <span />
                        </label>
                      </td>
                    </tr>
                    <tr>
                      <td><b>Kids</b></td>
                      <td><span className="font-[family-name:var(--mono)] text-sm2">BRG-K</span></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "90px" }} defaultValue="8.00" /></td>
                      <td className="num">$8.00</td>
                      <td className="num">—</td>
                      <td className="num">—</td>
                      <td>
                        <label className="ck">
                          <input type="radio" name="def" />
                          <span />
                        </label>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TableX>
            <div className="p-4">
              <button className="btn sm">
                <Icon name="plus" size={15} />
                <span>Add variant</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Price list rules</h3></div></div>
            <div className="card-b">
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Airport surcharge</div>
                  <div className="d">+$2.50 on all items</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Aggregator markup</div>
                  <div className="d">+15% to offset commission</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Happy hour</div>
                  <div className="d">−20% drinks, 4–6 PM</div>
                </div>
                <label className="tg">
                  <input type="checkbox" />
                  <i />
                </label>
              </div>
            </div>
          </div>
          <div className="alert info">
            <Icon name="info" size={18} />
            <div className="f1 flex-1 min-w-0">
              <b>Versioned publish</b>
              Price changes create a new catalog version. Open carts are re-quoted before checkout.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

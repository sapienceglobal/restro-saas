/* Merchant Admin · Stock adjustments
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function StockAdjustments() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Stock adjustments</h1>
          <div className="sub">Waste, spoilage, staff meals and count corrections</div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,1fr)_minmax(0,2fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>New adjustment</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Location</label>
                <select className="sel">
                  <option>Downtown</option>
                  <option>Riverside</option>
                  <option>Airport T2</option>
                </select>
              </div>
              <div className="field">
                <label>Ingredient</label>
                <div className="inp-ic">
                  <Icon name="search" size={17} />
                  <input className="inp" placeholder="" defaultValue="Atlantic salmon" />
                </div>
              </div>
              <div className="field">
                <label>Reason</label>
                <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
                  <div className="opt"><span className="sm text-sm2 b font-b">Waste</span></div>
                  <div className="opt on"><span className="sm text-sm2 b font-b">Spoilage</span></div>
                  <div className="opt"><span className="sm text-sm2 b font-b">Staff meal</span></div>
                  <div className="opt"><span className="sm text-sm2 b font-b">Count correction</span></div>
                </Choice>
              </div>
              <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                <div className="field">
                  <label>Quantity</label>
                  <div className="inp-g">
                    <span className="pre">−</span>
                    <input className="inp" placeholder="" defaultValue="0.8" />
                    <span className="suf">kg</span>
                  </div>
                </div>
                <div className="field">
                  <label>Value</label>
                  <input className="inp" type="text" placeholder="" defaultValue="$19.84" disabled />
                </div>
              </div>
              <div className="field">
                <label>Note</label>
                <textarea className="ta" rows="3" placeholder="" defaultValue="Fridge 2 temperature alarm overnight" />
              </div>
              <Act as="button" toast="Adjustment recorded in stock ledger" className="btn primary btn-block">
                <Icon name="check" size={17} />
                <span>Record adjustment</span>
              </Act>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h" style={{ paddingBottom: "14px" }}>
            <div><h3>History</h3></div>
            <div className="flex items-center gap-2" />
          </div>
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Ingredient</th>
                    <th>Reason</th>
                    <th className="num">Qty</th>
                    <th className="num">Value</th>
                    <th>By</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Nov 19</td>
                    <td><b>Atlantic salmon</b></td>
                    <td><span className="tag">Spoilage</span></td>
                    <td className="num">−0.8 kg</td>
                    <td className="num"><span className="bad-t">-$19.84</span></td>
                    <td>Kai N.</td>
                  </tr>
                  <tr>
                    <td>Nov 18</td>
                    <td><b>Brioche buns</b></td>
                    <td><span className="tag">Waste</span></td>
                    <td className="num">−12 pc</td>
                    <td className="num"><span className="bad-t">-$7.80</span></td>
                    <td>Ben O.</td>
                  </tr>
                  <tr>
                    <td>Nov 18</td>
                    <td><b>Mozzarella</b></td>
                    <td><span className="tag">Count correction</span></td>
                    <td className="num">+0.6 kg</td>
                    <td className="num"><span className="ok-t">$6.72</span></td>
                    <td>Jordan B.</td>
                  </tr>
                  <tr>
                    <td>Nov 17</td>
                    <td><b>Beef patty</b></td>
                    <td><span className="tag">Staff meal</span></td>
                    <td className="num">−6 pc</td>
                    <td className="num"><span className="bad-t">-$11.10</span></td>
                    <td>Ana T.</td>
                  </tr>
                  <tr>
                    <td>Nov 16</td>
                    <td><b>Avocado</b></td>
                    <td><span className="tag">Spoilage</span></td>
                    <td className="num">−9 pc</td>
                    <td className="num"><span className="bad-t">-$9.90</span></td>
                    <td>Kai N.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}

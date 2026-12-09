/* Merchant Admin · Recipes / BOM
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, TableX } from "@/components/admin/runtime";

export default function RecipesBom() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <div className="crumbs">
            Inventory
            <Icon name="chevR" size={12} />
            Recipes
          </div>
          <h1>Recipe · Butter Chicken Bowl</h1>
          <div className="sub">Bill of materials per portion — deducts stock on each sale</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="copy" size={17} />
            <span>Duplicate</span>
          </button>
          <Act as="button" toast="Recipe saved · v4" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card flush">
          <div className="card-h"><div><h3>Ingredients per portion</h3></div></div>
          <div className="card-b flush">
            <TableX>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Ingredient</th>
                      <th className="num">Qty</th>
                      <th>Unit</th>
                      <th className="num">Cost</th>
                      <th>Waste %</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><b>Chicken thigh</b></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "80px" }} defaultValue="180" /></td>
                      <td>g</td>
                      <td className="num">$1.62</td>
                      <td>5%</td>
                    </tr>
                    <tr>
                      <td><b>Makhani sauce (sub-recipe)</b></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "80px" }} defaultValue="120" /></td>
                      <td>ml</td>
                      <td className="num">$0.96</td>
                      <td>2%</td>
                    </tr>
                    <tr>
                      <td><b>Basmati saffron rice</b></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "80px" }} defaultValue="200" /></td>
                      <td>g</td>
                      <td className="num">$0.48</td>
                      <td>3%</td>
                    </tr>
                    <tr>
                      <td><b>Garlic naan crisps</b></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "80px" }} defaultValue="30" /></td>
                      <td>g</td>
                      <td className="num">$0.22</td>
                      <td>0%</td>
                    </tr>
                    <tr>
                      <td><b>Cream</b></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "80px" }} defaultValue="20" /></td>
                      <td>ml</td>
                      <td className="num">$0.14</td>
                      <td>0%</td>
                    </tr>
                    <tr>
                      <td><b>Coriander</b></td>
                      <td className="num"><input className="inp sm text-right" style={{ width: "80px" }} defaultValue="3" /></td>
                      <td>g</td>
                      <td className="num">$0.05</td>
                      <td>15%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </TableX>
            <div className="p-4">
              <button className="btn sm">
                <Icon name="plus" size={15} />
                <span>Add ingredient</span>
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Costing</h3></div></div>
            <div className="card-b">
              <div className="flex items-center gap-5 flex-wrap" style={{ alignItems: "center" }}>
                <svg width="140" height="140" viewBox="0 0 42 42" role="img" aria-label="Donut chart">
                  <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--sunken)" }} strokeWidth="5.2" />
                  <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5.2" strokeDasharray="21.2 78.8" strokeDashoffset="25" />
                  <circle cx="21" cy="21" r="15.9155" fill="none" style={{ stroke: "var(--pri-100)" }} strokeWidth="5.2" strokeDasharray="77.2 22.8" strokeDashoffset="3" />
                  <text x="21" y="21.5" textAnchor="middle" style={{ fontSize: "6px", fontWeight: "700", fill: "var(--ink)" }}>
                    21.7%
                  </text>
                  <text x="21" y="26.5" textAnchor="middle" style={{ fontSize: "2.8px", fill: "var(--ink-3)" }}>food cost</text>
                </svg>
                <div className="flex flex-col gap-2 f1 flex-1 min-w-0" style={{ minWidth: "140px" }}>
                  <div className="flex items-center gap-2 sm text-sm2">
                    <i className="dot" style={{ background: "var(--pri)", width: "10px", height: "10px", borderRadius: "3px" }} />
                    <span className="f1 flex-1 min-w-0 text-ink-2">Food cost</span>
                    <b className="tnum">$3.47</b>
                  </div>
                  <div className="flex items-center gap-2 sm text-sm2">
                    <i className="dot" style={{ background: "var(--pri-100)", width: "10px", height: "10px", borderRadius: "3px" }} />
                    <span className="f1 flex-1 min-w-0 text-ink-2">Gross margin</span>
                    <b className="tnum">$12.53</b>
                  </div>
                </div>
              </div>
              <div className="dvd" />
              <dl className="kv">
                <dt>Menu price</dt>
                <dd>$16.00</dd>
                <dt>Target food cost</dt>
                <dd>≤ 28%</dd>
                <dt>Yield</dt>
                <dd>1 portion</dd>
                <dt>Prep time</dt>
                <dd>6 min</dd>
              </dl>
            </div>
          </div>
          <div className="alert ok">
            <Icon name="checkc" size={18} />
            <div className="f1 flex-1 min-w-0">
              <b>Healthy margin</b>
              Food cost is 6.3 pts under target.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

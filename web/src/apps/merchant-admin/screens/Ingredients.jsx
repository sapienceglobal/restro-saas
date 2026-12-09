/* Merchant Admin · Ingredients
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice, TableX } from "@/components/admin/runtime";

export default function Ingredients() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Ingredients</h1>
          <div className="sub">186 ingredients · stock value $18,420</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="list" size={17} />
            <span>Count stock</span>
          </button>
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add ingredient</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search ingredients…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Low stock (5)</button>
            <button className="chip">Dairy</button>
            <button className="chip">Protein</button>
            <button className="chip">Produce</button>
            <button className="chip">Dry goods</button>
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
            <button className="btn sm">
              <Icon name="download" size={15} />
              <span>Export</span>
            </button>
            <button className="btn sm">
              <Icon name="trash" size={15} />
              <span>Delete</span>
            </button>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th className="ck"><input type="checkbox" data-check-all aria-label="Select all" /></th>
                  <th>Ingredient</th>
                  <th>Unit</th>
                  <th className="num">Cost / unit</th>
                  <th className="num">On hand</th>
                  <th className="num">Par</th>
                  <th>Level</th>
                  <th>Status</th>
                  <th>Supplier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Mozzarella fior di latte</b></td>
                  <td>kg</td>
                  <td className="num">$11.20</td>
                  <td className="num">4.5</td>
                  <td className="num">12</td>
                  <td><div style={{ width: "90px" }}><div className="prog bad sm"><i style={{ width: "37.5%" }} /></div></div></td>
                  <td><span className="badge warn">Low stock</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">Bay Dairy</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Atlantic salmon</b></td>
                  <td>kg</td>
                  <td className="num">$24.80</td>
                  <td className="num">2.1</td>
                  <td className="num">8</td>
                  <td><div style={{ width: "90px" }}><div className="prog bad sm"><i style={{ width: "26.25%" }} /></div></div></td>
                  <td><span className="badge warn">Low stock</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">Pacific Fish Co.</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Arborio rice</b></td>
                  <td>kg</td>
                  <td className="num">$3.40</td>
                  <td className="num">38</td>
                  <td className="num">25</td>
                  <td><div style={{ width: "90px" }}><div className="prog ok sm"><i style={{ width: "100%" }} /></div></div></td>
                  <td><span className="badge ok">In stock</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">Euro Imports</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Brioche buns</b></td>
                  <td>pc</td>
                  <td className="num">$0.65</td>
                  <td className="num">120</td>
                  <td className="num">150</td>
                  <td><div style={{ width: "90px" }}><div className="prog warn sm"><i style={{ width: "80%" }} /></div></div></td>
                  <td><span className="badge">Reorder</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">Golden Bakery</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Avocado</b></td>
                  <td>pc</td>
                  <td className="num">$1.10</td>
                  <td className="num">14</td>
                  <td className="num">60</td>
                  <td>
                    <div style={{ width: "90px" }}>
                      <div className="prog bad sm"><i style={{ width: "23.333333333333332%" }} /></div>
                    </div>
                  </td>
                  <td><span className="badge warn">Low stock</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">FreshFarm</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Beef patty 120g</b></td>
                  <td>pc</td>
                  <td className="num">$1.85</td>
                  <td className="num">210</td>
                  <td className="num">180</td>
                  <td><div style={{ width: "90px" }}><div className="prog ok sm"><i style={{ width: "100%" }} /></div></div></td>
                  <td><span className="badge ok">In stock</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">Prime Meats</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Matcha powder</b></td>
                  <td>kg</td>
                  <td className="num">$82.00</td>
                  <td className="num">1.4</td>
                  <td className="num">1</td>
                  <td><div style={{ width: "90px" }}><div className="prog ok sm"><i style={{ width: "100%" }} /></div></div></td>
                  <td><span className="badge ok">In stock</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">Kyoto Tea</span></td>
                </tr>
                <tr>
                  <td className="ck"><input type="checkbox" data-row aria-label="Select row" /></td>
                  <td><b>Lemons</b></td>
                  <td>kg</td>
                  <td className="num">$2.90</td>
                  <td className="num">9</td>
                  <td className="num">10</td>
                  <td><div style={{ width: "90px" }}><div className="prog warn sm"><i style={{ width: "90%" }} /></div></div></td>
                  <td><span className="badge">Reorder</span></td>
                  <td><span className="sm text-sm2 m text-ink-3">FreshFarm</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

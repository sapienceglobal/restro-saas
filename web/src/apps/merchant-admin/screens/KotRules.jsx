/* Merchant Admin · KOT rules
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function KotRules() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>KOT routing rules</h1>
          <div className="sub">Decide which station receives each item, and how tickets print</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="play" size={17} />
            <span>Test with order</span>
          </button>
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New rule</span>
          </button>
        </div>
      </div>
      <div className="card">
        <TableX>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>#</th>
                  <th>When</th>
                  <th>Then route to</th>
                  <th>Copies</th>
                  <th>Priority</th>
                  <th>Active</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span className="m text-ink-3">1</span></td>
                  <td><span className="sm text-sm2">Category is Mains, Burgers</span></td>
                  <td><b>Grill</b></td>
                  <td>1</td>
                  <td><span className="badge">Normal</span></td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><span className="m text-ink-3">2</span></td>
                  <td><span className="sm text-sm2">Category is Starters</span></td>
                  <td><b>Fryer</b></td>
                  <td>1</td>
                  <td><span className="badge">Normal</span></td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><span className="m text-ink-3">3</span></td>
                  <td><span className="sm text-sm2">Category is Pizza</span></td>
                  <td><b>Pizza oven</b></td>
                  <td>1</td>
                  <td><span className="badge">Normal</span></td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><span className="m text-ink-3">4</span></td>
                  <td><span className="sm text-sm2">Channel is Aggregator</span></td>
                  <td><b>Expo + label printer</b></td>
                  <td>2</td>
                  <td><span className="badge">Normal</span></td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><span className="m text-ink-3">5</span></td>
                  <td><span className="sm text-sm2">Order has allergy note</span></td>
                  <td><b>All stations (highlight red)</b></td>
                  <td>1</td>
                  <td><span className="badge bad">High</span></td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
                <tr>
                  <td><span className="m text-ink-3">6</span></td>
                  <td><span className="sm text-sm2">Course is Dessert</span></td>
                  <td><b>Hold until fired by waiter</b></td>
                  <td>0</td>
                  <td><span className="badge">Low</span></td>
                  <td>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Ticket format</h3></div></div>
          <div className="card-b">
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Group by course</div></div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Show modifiers in bold red</div></div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0"><div className="t">Print customer name</div></div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
            <div className="srow">
              <div className="f1 flex-1 min-w-0">
                <div className="t">Reprint on order edit</div>
                <div className="d">Marks changed lines with ★</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Ticket preview</h3></div></div>
          <div className="card-b">
            <div className="font-[family-name:var(--mono)] text-sm2" style={{ background: "#FFFDF6", border: "1px dashed var(--line-2)", borderRadius: "8px", padding: "16px", maxWidth: "280px", margin: "auto", fontSize: "12.5px", lineHeight: "1.7" }}>
              <div className="text-center b font-b">*** GRILL ***</div>
              <div className="text-center">#SR-10492 · DELIVERY</div>
              <div className="text-center">12:42 PM · Web</div>
              --------------------------------
              <br />
              <b>2 × SMASH BURGER</b>
              <br />
              {" "}
              <b style={{ color: "#C2372D" }}>+ DOUBLE, + BACON</b>
              <br />
              {" "}
              <b style={{ color: "#C2372D" }}>! NO ONION</b>
              <br />
              1 × TRUFFLE FRIES
              <br />
              --------------------------------
              <div className="text-center">Due 12:57 PM</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

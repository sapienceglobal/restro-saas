/* Merchant Admin · Stock transfers
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { TableX } from "@/components/admin/runtime";

export default function StockTransfers() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Stock transfers</h1>
          <div className="sub">Move stock between locations</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New transfer</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <TableX>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Transfer</th>
                    <th>From → To</th>
                    <th>Items</th>
                    <th>Requested</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">TR-118</b></td>
                    <td>
                      <div className="flex items-center gap-1.5 sm text-sm2">
                        {"Downtown "}
                        <Icon name="arrowR" size={14} />
                        {" Airport T2"}
                      </div>
                    </td>
                    <td>4 items · $212</td>
                    <td>Nov 19</td>
                    <td><span className="badge warn">In progress</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">TR-117</b></td>
                    <td>
                      <div className="flex items-center gap-1.5 sm text-sm2">
                        {"Riverside "}
                        <Icon name="arrowR" size={14} />
                        {" Downtown"}
                      </div>
                    </td>
                    <td>2 items · $64</td>
                    <td>Nov 18</td>
                    <td><span className="badge ok">Completed</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">TR-116</b></td>
                    <td>
                      <div className="flex items-center gap-1.5 sm text-sm2">
                        {"Downtown "}
                        <Icon name="arrowR" size={14} />
                        {" Riverside"}
                      </div>
                    </td>
                    <td>6 items · $380</td>
                    <td>Nov 15</td>
                    <td><span className="badge ok">Completed</span></td>
                  </tr>
                  <tr>
                    <td><b className="font-[family-name:var(--mono)] text-sm2">TR-115</b></td>
                    <td>
                      <div className="flex items-center gap-1.5 sm text-sm2">
                        {"Airport T2 "}
                        <Icon name="arrowR" size={14} />
                        {" Downtown"}
                      </div>
                    </td>
                    <td>1 item · $28</td>
                    <td>Nov 14</td>
                    <td><span className="badge bad">Rejected</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>TR-118 · Downtown → Airport T2</h3></div></div>
          <div className="card-b">
            <div className="steps">
              <span className="step done">
                <i><Icon name="check" size={13} /></i>
                <span className="hide-m">Requested</span>
              </span>
              <span className="step-sep done" />
              <span className="step done">
                <i><Icon name="check" size={13} /></i>
                <span className="hide-m">Approved</span>
              </span>
              <span className="step-sep done" />
              <span className="step now">
                <i>3</i>
                <span className="hide-m">In transit</span>
              </span>
              <span className="step-sep" />
              <span className="step">
                <i>4</i>
                <span className="hide-m">Received</span>
              </span>
            </div>
            <div className="mt-4">
              <div className="li">
                <span className="sq n"><Icon name="box" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Mozzarella</div>
                  <div className="s">3 kg</div>
                </div>
                <div className="r">
                  <label className="ck">
                    <input type="checkbox" defaultChecked />
                    <span>Packed</span>
                  </label>
                </div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="box" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Beef patty</div>
                  <div className="s">40 pc</div>
                </div>
                <div className="r">
                  <label className="ck">
                    <input type="checkbox" defaultChecked />
                    <span>Packed</span>
                  </label>
                </div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="box" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Brioche buns</div>
                  <div className="s">40 pc</div>
                </div>
                <div className="r">
                  <label className="ck">
                    <input type="checkbox" defaultChecked />
                    <span>Packed</span>
                  </label>
                </div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="box" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Truffle oil</div>
                  <div className="s">0.5 L</div>
                </div>
                <div className="r">
                  <label className="ck">
                    <input type="checkbox" defaultChecked />
                    <span>Packed</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

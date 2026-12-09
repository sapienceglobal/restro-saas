/* Merchant Admin · Purchase orders
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function PurchaseOrders() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0"><h1>Purchase orders</h1></div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="sparkle" size={17} />
            <span>Suggested reorder</span>
          </button>
          <Act as="button" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="btn primary">
            <Icon name="plus" size={17} />
            <span>New PO</span>
          </Act>
        </div>
      </div>
      <div className="kpis">
        <div className="card kpi">
          <div className="l">Open POs</div>
          <div className="v">6</div>
        </div>
        <div className="card kpi">
          <div className="l">Awaiting delivery</div>
          <div className="v">$4,820.00</div>
        </div>
        <div className="card kpi">
          <div className="l">Received this month</div>
          <div className="v">$21,360.00</div>
          <div className="d up">
            <Icon name="chevU" size={14} />
            {"+4% "}
            <span className="m text-ink-3">vs last period</span>
          </div>
        </div>
        <div className="card kpi">
          <div className="l">On-time suppliers</div>
          <div className="v">92%</div>
        </div>
      </div>
      <div className="mt-4">
        <div className="card">
          <div className="toolbar">
            <div style={{ width: "280px", maxWidth: "100%" }}>
              <div className="inp-ic">
                <Icon name="search" size={17} />
                <input className="inp" placeholder="Search POs…" defaultValue="" />
              </div>
            </div>
            <Choice as="div" item=":scope>.chip" className="chips">
              <button className="chip on">All</button>
              <button className="chip">Draft</button>
              <button className="chip">Sent</button>
              <button className="chip">Partial</button>
              <button className="chip">Received</button>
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
                    <th>PO #</th>
                    <th>Supplier</th>
                    <th>Location</th>
                    <th>Created</th>
                    <th>Expected</th>
                    <th className="num">Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <Act as="tr" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">PO-2291</b></td>
                    <td>Bay Dairy</td>
                    <td>Downtown</td>
                    <td>Nov 18</td>
                    <td>Nov 20</td>
                    <td className="num">$612.40</td>
                    <td><span className="badge info">Sent</span></td>
                  </Act>
                  <Act as="tr" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">PO-2290</b></td>
                    <td>Pacific Fish Co.</td>
                    <td>Downtown</td>
                    <td>Nov 18</td>
                    <td>Nov 19</td>
                    <td className="num">$1,488.00</td>
                    <td><span className="badge warn">Partial</span></td>
                  </Act>
                  <Act as="tr" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">PO-2289</b></td>
                    <td>FreshFarm</td>
                    <td>Riverside</td>
                    <td>Nov 17</td>
                    <td>Nov 18</td>
                    <td className="num">$342.10</td>
                    <td><span className="badge">Received</span></td>
                  </Act>
                  <Act as="tr" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">PO-2288</b></td>
                    <td>Prime Meats</td>
                    <td>Airport T2</td>
                    <td>Nov 16</td>
                    <td>Nov 19</td>
                    <td className="num">$2,210.00</td>
                    <td><span className="badge info">Sent</span></td>
                  </Act>
                  <Act as="tr" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">PO-2287</b></td>
                    <td>Golden Bakery</td>
                    <td>Downtown</td>
                    <td>Nov 16</td>
                    <td>—</td>
                    <td className="num">$168.00</td>
                    <td><span className="badge warn">Draft</span></td>
                  </Act>
                  <Act as="tr" overlay={{ kind: "drawer", title: "PO-2290 · Pacific Fish Co.", body: (
  <>
    <div className="steps">
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Draft</span>
      </span>
      <span className="step-sep done" />
      <span className="step done">
        <i><Icon name="check" size={13} /></i>
        <span className="hide-m">Sent</span>
      </span>
      <span className="step-sep done" />
      <span className="step now">
        <i>3</i>
        <span className="hide-m">Partial</span>
      </span>
      <span className="step-sep" />
      <span className="step">
        <i>4</i>
        <span className="hide-m">Received</span>
      </span>
    </div>
    <div className="mt-4">
      <TableX>
        <div className="tbl-wrap">
          <table className="tbl compact">
            <thead>
              <tr>
                <th>Item</th>
                <th className="num">Ordered</th>
                <th className="num">Received</th>
                <th className="num">Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Atlantic salmon</td>
                <td className="num">20 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="12" /></td>
                <td className="num">$496.00</td>
              </tr>
              <tr>
                <td>Tuna loin</td>
                <td className="num">10 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="10" /></td>
                <td className="num">$420.00</td>
              </tr>
              <tr>
                <td>Prawns 16/20</td>
                <td className="num">15 kg</td>
                <td className="num"><input className="inp sm text-right" style={{ width: "70px" }} defaultValue="0" /></td>
                <td className="num">$572.00</td>
              </tr>
            </tbody>
          </table>
        </div>
      </TableX>
    </div>
    <div className="mt-4">
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Short delivery</b>
          8 kg salmon and 15 kg prawns outstanding.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <button className="btn ghost"><span>Close PO</span></button>
    <Act as="button" toast="Stock updated" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Receive items</span>
    </Act>
  </>
) }} className="clickable">
                    <td><b className="font-[family-name:var(--mono)] text-sm2">PO-2286</b></td>
                    <td>Euro Imports</td>
                    <td>All</td>
                    <td>Nov 12</td>
                    <td>Nov 15</td>
                    <td className="num">$940.00</td>
                    <td><span className="badge bad">Overdue</span></td>
                  </Act>
                </tbody>
              </table>
            </div>
          </TableX>
        </div>
      </div>
    </>
  );
}

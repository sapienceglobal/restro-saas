/* Merchant Admin · Coupons / offers
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice, TableX } from "@/components/admin/runtime";

export default function CouponsOffers() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0"><h1>{"Coupons & offers"}</h1></div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" overlay={{ kind: "drawer", title: "New offer", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Offer type</label>
        <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="opt on"><span className="sm text-sm2 b font-b">% discount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Fixed amount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Free delivery</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Buy X get Y</span></div>
        </Choice>
      </div>
      <div className="field">
        <label>Code</label>
        <input className="inp" type="text" placeholder="" defaultValue="WINTER15" />
        <div className="hint">Leave blank for automatic offer</div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Discount</label>
          <div className="inp-g">
            <input className="inp" placeholder="" defaultValue="15" />
            <span className="suf">%</span>
          </div>
        </div>
        <div className="field">
          <label>Min order</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="25" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Starts</label>
          <input className="inp" type="text" placeholder="" defaultValue="Dec 1, 2026" />
        </div>
        <div className="field">
          <label>Ends</label>
          <input className="inp" type="text" placeholder="" defaultValue="Jan 15, 2027" />
        </div>
      </div>
      <div className="field">
        <label>Limits</label>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <input className="inp" type="text" placeholder="Total uses" defaultValue="2000" />
          <input className="inp" type="text" placeholder="Per customer" defaultValue="1" />
        </div>
      </div>
      <div className="field">
        <label>Applies to</label>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All items</button>
          <button className="chip">Categories</button>
          <button className="chip">Items</button>
        </Choice>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Offer created" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Create offer</span>
    </Act>
  </>
) }} className="btn primary">
            <Icon name="plus" size={17} />
            <span>New offer</span>
          </Act>
        </div>
      </div>
      <div className="card">
        <div className="toolbar">
          <div style={{ width: "280px", maxWidth: "100%" }}>
            <div className="inp-ic">
              <Icon name="search" size={17} />
              <input className="inp" placeholder="Search codes…" defaultValue="" />
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">All</button>
            <button className="chip">Active</button>
            <button className="chip">Scheduled</button>
            <button className="chip">Expired</button>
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
                  <th>Code / offer</th>
                  <th>Type</th>
                  <th>Channels</th>
                  <th className="num">Redemptions</th>
                  <th className="num">Revenue</th>
                  <th>Ends</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <Act as="tr" overlay={{ kind: "drawer", title: "New offer", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Offer type</label>
        <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="opt on"><span className="sm text-sm2 b font-b">% discount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Fixed amount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Free delivery</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Buy X get Y</span></div>
        </Choice>
      </div>
      <div className="field">
        <label>Code</label>
        <input className="inp" type="text" placeholder="" defaultValue="WINTER15" />
        <div className="hint">Leave blank for automatic offer</div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Discount</label>
          <div className="inp-g">
            <input className="inp" placeholder="" defaultValue="15" />
            <span className="suf">%</span>
          </div>
        </div>
        <div className="field">
          <label>Min order</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="25" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Starts</label>
          <input className="inp" type="text" placeholder="" defaultValue="Dec 1, 2026" />
        </div>
        <div className="field">
          <label>Ends</label>
          <input className="inp" type="text" placeholder="" defaultValue="Jan 15, 2027" />
        </div>
      </div>
      <div className="field">
        <label>Limits</label>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <input className="inp" type="text" placeholder="Total uses" defaultValue="2000" />
          <input className="inp" type="text" placeholder="Per customer" defaultValue="1" />
        </div>
      </div>
      <div className="field">
        <label>Applies to</label>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All items</button>
          <button className="chip">Categories</button>
          <button className="chip">Items</button>
        </Choice>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Offer created" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Create offer</span>
    </Act>
  </>
) }} className="clickable">
                  <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">SAVE10</span></td>
                  <td>10% off · min $30</td>
                  <td>All</td>
                  <td className="num">1,204 / 2,000</td>
                  <td className="num">$18,420</td>
                  <td>Dec 31</td>
                  <td><span className="badge ok">Active</span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "New offer", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Offer type</label>
        <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="opt on"><span className="sm text-sm2 b font-b">% discount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Fixed amount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Free delivery</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Buy X get Y</span></div>
        </Choice>
      </div>
      <div className="field">
        <label>Code</label>
        <input className="inp" type="text" placeholder="" defaultValue="WINTER15" />
        <div className="hint">Leave blank for automatic offer</div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Discount</label>
          <div className="inp-g">
            <input className="inp" placeholder="" defaultValue="15" />
            <span className="suf">%</span>
          </div>
        </div>
        <div className="field">
          <label>Min order</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="25" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Starts</label>
          <input className="inp" type="text" placeholder="" defaultValue="Dec 1, 2026" />
        </div>
        <div className="field">
          <label>Ends</label>
          <input className="inp" type="text" placeholder="" defaultValue="Jan 15, 2027" />
        </div>
      </div>
      <div className="field">
        <label>Limits</label>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <input className="inp" type="text" placeholder="Total uses" defaultValue="2000" />
          <input className="inp" type="text" placeholder="Per customer" defaultValue="1" />
        </div>
      </div>
      <div className="field">
        <label>Applies to</label>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All items</button>
          <button className="chip">Categories</button>
          <button className="chip">Items</button>
        </Choice>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Offer created" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Create offer</span>
    </Act>
  </>
) }} className="clickable">
                  <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">FREEDEL</span></td>
                  <td>Free delivery</td>
                  <td>Web, App</td>
                  <td className="num">642</td>
                  <td className="num">$9,120</td>
                  <td>Nov 30</td>
                  <td><span className="badge ok">Active</span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "New offer", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Offer type</label>
        <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="opt on"><span className="sm text-sm2 b font-b">% discount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Fixed amount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Free delivery</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Buy X get Y</span></div>
        </Choice>
      </div>
      <div className="field">
        <label>Code</label>
        <input className="inp" type="text" placeholder="" defaultValue="WINTER15" />
        <div className="hint">Leave blank for automatic offer</div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Discount</label>
          <div className="inp-g">
            <input className="inp" placeholder="" defaultValue="15" />
            <span className="suf">%</span>
          </div>
        </div>
        <div className="field">
          <label>Min order</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="25" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Starts</label>
          <input className="inp" type="text" placeholder="" defaultValue="Dec 1, 2026" />
        </div>
        <div className="field">
          <label>Ends</label>
          <input className="inp" type="text" placeholder="" defaultValue="Jan 15, 2027" />
        </div>
      </div>
      <div className="field">
        <label>Limits</label>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <input className="inp" type="text" placeholder="Total uses" defaultValue="2000" />
          <input className="inp" type="text" placeholder="Per customer" defaultValue="1" />
        </div>
      </div>
      <div className="field">
        <label>Applies to</label>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All items</button>
          <button className="chip">Categories</button>
          <button className="chip">Items</button>
        </Choice>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Offer created" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Create offer</span>
    </Act>
  </>
) }} className="clickable">
                  <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">WELCOME5</span></td>
                  <td>$5 off first order</td>
                  <td>App</td>
                  <td className="num">388</td>
                  <td className="num">$6,200</td>
                  <td>—</td>
                  <td><span className="badge ok">Active</span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "New offer", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Offer type</label>
        <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="opt on"><span className="sm text-sm2 b font-b">% discount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Fixed amount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Free delivery</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Buy X get Y</span></div>
        </Choice>
      </div>
      <div className="field">
        <label>Code</label>
        <input className="inp" type="text" placeholder="" defaultValue="WINTER15" />
        <div className="hint">Leave blank for automatic offer</div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Discount</label>
          <div className="inp-g">
            <input className="inp" placeholder="" defaultValue="15" />
            <span className="suf">%</span>
          </div>
        </div>
        <div className="field">
          <label>Min order</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="25" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Starts</label>
          <input className="inp" type="text" placeholder="" defaultValue="Dec 1, 2026" />
        </div>
        <div className="field">
          <label>Ends</label>
          <input className="inp" type="text" placeholder="" defaultValue="Jan 15, 2027" />
        </div>
      </div>
      <div className="field">
        <label>Limits</label>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <input className="inp" type="text" placeholder="Total uses" defaultValue="2000" />
          <input className="inp" type="text" placeholder="Per customer" defaultValue="1" />
        </div>
      </div>
      <div className="field">
        <label>Applies to</label>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All items</button>
          <button className="chip">Categories</button>
          <button className="chip">Items</button>
        </Choice>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Offer created" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Create offer</span>
    </Act>
  </>
) }} className="clickable">
                  <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">LUNCH20</span></td>
                  <td>20% off Bowls, 11–3</td>
                  <td>All</td>
                  <td className="num">0</td>
                  <td className="num">$0</td>
                  <td>Dec 15</td>
                  <td><span className="badge warn">Scheduled</span></td>
                </Act>
                <Act as="tr" overlay={{ kind: "drawer", title: "New offer", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Offer type</label>
        <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-2 mob:grid-cols-1">
          <div className="opt on"><span className="sm text-sm2 b font-b">% discount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Fixed amount</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Free delivery</span></div>
          <div className="opt"><span className="sm text-sm2 b font-b">Buy X get Y</span></div>
        </Choice>
      </div>
      <div className="field">
        <label>Code</label>
        <input className="inp" type="text" placeholder="" defaultValue="WINTER15" />
        <div className="hint">Leave blank for automatic offer</div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Discount</label>
          <div className="inp-g">
            <input className="inp" placeholder="" defaultValue="15" />
            <span className="suf">%</span>
          </div>
        </div>
        <div className="field">
          <label>Min order</label>
          <div className="inp-g">
            <span className="pre">$</span>
            <input className="inp" placeholder="" defaultValue="25" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="field">
          <label>Starts</label>
          <input className="inp" type="text" placeholder="" defaultValue="Dec 1, 2026" />
        </div>
        <div className="field">
          <label>Ends</label>
          <input className="inp" type="text" placeholder="" defaultValue="Jan 15, 2027" />
        </div>
      </div>
      <div className="field">
        <label>Limits</label>
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <input className="inp" type="text" placeholder="Total uses" defaultValue="2000" />
          <input className="inp" type="text" placeholder="Per customer" defaultValue="1" />
        </div>
      </div>
      <div className="field">
        <label>Applies to</label>
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All items</button>
          <button className="chip">Categories</button>
          <button className="chip">Items</button>
        </Choice>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" close className="btn ghost"><span>Cancel</span></Act>
    <Act as="button" toast="Offer created" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Create offer</span>
    </Act>
  </>
) }} className="clickable">
                  <td><span className="font-[family-name:var(--mono)] text-sm2 b font-b">HALLOWEEN</span></td>
                  <td>BOGO pizza</td>
                  <td>Web</td>
                  <td className="num">911</td>
                  <td className="num">$14,010</td>
                  <td>Oct 31</td>
                  <td><span className="badge bad">Expired</span></td>
                </Act>
              </tbody>
            </table>
          </div>
        </TableX>
      </div>
    </>
  );
}

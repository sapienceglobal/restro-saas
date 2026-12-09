/* Merchant Admin · Order inbox
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function OrderInbox() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Order inbox</h1>
          <div className="sub">Live · auto-refreshing · sound alerts on</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Choice as="div" item=":scope>button" className="seg" role="tablist">
            <button className="on" role="tab">Board</button>
            <button role="tab">List</button>
          </Choice>
          <button className="btn icon" aria-label="Sound"><Icon name="bell" size={17} /></button>
          <Act as="button" go="/merchant-admin/manual-order-entry" className="btn primary">
            <Icon name="plus" size={17} />
            <span>New order</span>
          </Act>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-wrap mb-4">
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All channels</button>
          <button className="chip">Website</button>
          <button className="chip">App</button>
          <button className="chip">POS</button>
          <button className="chip">QR</button>
          <button className="chip">Aggregators</button>
        </Choice>
        <div className="ml-auto">
          <select className="sel sm">
            <option>All locations</option>
            <option>Downtown</option>
            <option>Riverside</option>
            <option>Airport T2</option>
          </select>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,minmax(240px,1fr))", gap: "14px", overflowX: "auto", paddingBottom: "8px" }}>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 px4">
            <span className="badge info">New</span>
            <span className="m text-ink-3 sm text-sm2">2</span>
          </div>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10492</b>
                <span className="xs text-xs2 m text-ink-3">Just now</span>
              </div>
              <div className="sm text-sm2 mt-1">Aisha Khan</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Web</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">1 items · Card</span>
                <b className="tnum">$42.50</b>
              </div>
              <div className="flex items-center gap-1.5 mt10">
                <Act as="button" toast="Order rejected" className="btn sm danger"><span>Reject</span></Act>
                <Act as="button" toast="Order accepted · ticket sent to kitchen" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Accept</span>
                </Act>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10491</b>
                <span className="xs text-xs2 m text-ink-3">6 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Marco Rossi</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Pickup</span>
                <span className="tag">App</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">4 items · Card</span>
                <b className="tnum">$18.75</b>
              </div>
              <div className="flex items-center gap-1.5 mt10">
                <Act as="button" toast="Order rejected" className="btn sm danger"><span>Reject</span></Act>
                <Act as="button" toast="Order accepted · ticket sent to kitchen" className="btn sm primary f1 flex-1 min-w-0">
                  <Icon name="check" size={15} />
                  <span>Accept</span>
                </Act>
              </div>
            </div>
          </Act>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 px4">
            <span className="badge pri">Accepted</span>
            <span className="m text-ink-3 sm text-sm2">2</span>
          </div>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10490</b>
                <span className="xs text-xs2 m text-ink-3">12 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Priya Nair</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Dine-in</span>
                <span className="tag">POS</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">2 items · Cash</span>
                <b className="tnum">$63.20</b>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10489</b>
                <span className="xs text-xs2 m text-ink-3">18 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Liam Carter</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Dine-in</span>
                <span className="tag">QR table</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">5 items · Wallet</span>
                <b className="tnum">$27.00</b>
              </div>
            </div>
          </Act>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 px4">
            <span className="badge warn">Preparing</span>
            <span className="m text-ink-3 sm text-sm2">2</span>
          </div>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10489</b>
                <span className="xs text-xs2 m text-ink-3">18 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Liam Carter</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Dine-in</span>
                <span className="tag">QR table</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">5 items · Wallet</span>
                <b className="tnum">$27.00</b>
              </div>
              <div className="mt10">
                <div className="prog warn sm"><i style={{ width: "40%" }} /></div>
                <div className="xs text-xs2 m text-ink-3 mt-1">8 min left of 15</div>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10488</b>
                <span className="xs text-xs2 m text-ink-3">24 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Sofia Mendes</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Uber Eats</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">3 items · Card</span>
                <b className="tnum">$88.40</b>
              </div>
              <div className="mt10">
                <div className="prog warn sm"><i style={{ width: "70%" }} /></div>
                <div className="xs text-xs2 m text-ink-3 mt-1">5 min left of 15</div>
              </div>
            </div>
          </Act>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 px4">
            <span className="badge ok">Ready</span>
            <span className="m text-ink-3 sm text-sm2">2</span>
          </div>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10487</b>
                <span className="xs text-xs2 m text-ink-3">30 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Daniel Kim</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Pickup</span>
                <span className="tag">App</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">1 items · Card</span>
                <b className="tnum">$15.50</b>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10491</b>
                <span className="xs text-xs2 m text-ink-3">6 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Marco Rossi</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Pickup</span>
                <span className="tag">App</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">4 items · Card</span>
                <b className="tnum">$18.75</b>
              </div>
            </div>
          </Act>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-2 px4">
            <span className="badge vio">Out for delivery</span>
            <span className="m text-ink-3 sm text-sm2">1</span>
          </div>
          <Act as="div" go="/merchant-admin/order-detail" className="card hover">
            <div className="card-b" style={{ padding: "12px 14px" }}>
              <div className="flex items-center justify-between">
                <b>#SR-10486</b>
                <span className="xs text-xs2 m text-ink-3">36 min ago</span>
              </div>
              <div className="sm text-sm2 mt-1">Emma Wilson</div>
              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Web</span>
              </div>
              <div className="dvd" style={{ margin: "10px 0" }} />
              <div className="flex items-center justify-between">
                <span className="sm text-sm2 m text-ink-3">4 items · Cash</span>
                <b className="tnum">$36.90</b>
              </div>
            </div>
          </Act>
        </div>
      </div>
    </>
  );
}

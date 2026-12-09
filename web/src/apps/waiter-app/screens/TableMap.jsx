/* Waiter app · Table map
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function TableMap() {
  return (
    <>
      <div className="ps">
        <div className="ps-sb">
          <span>9:41</span>
          <span className="r">
            <Icon name="signal" size={16} />
            <Icon name="wifi" size={16} />
            <Icon name="battery" size={22} />
          </span>
        </div>
        <div className="ps-h big">
          <h2>Tables</h2>
          <span className="badge ok">5 / 9 busy</span>
        </div>
        <div className="ps-b">
          <div className="mx-gcard mb-4">
            <div className="flex items-center justify-between" style={{ position: "relative", zIndex: "1" }}>
              <div>
                <div className="sm text-sm2" style={{ opacity: ".85" }}>Good afternoon, Leo</div>
                <div style={{ fontSize: "24px", fontWeight: "900" }}>5 of 9 tables busy</div>
                <div className="sm text-sm2 mt-1" style={{ opacity: ".85" }}>2 bills requested · avg. turn 52 min</div>
              </div>
              <span style={{ width: "56px", height: "56px", borderRadius: "50%", background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center" }}>
                <Icon name="table" size={26} />
              </span>
            </div>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips mb-3">
            <button className="chip on">Section A</button>
            <button className="chip">Patio</button>
            <button className="chip">Bar</button>
            <button className="chip">All</button>
          </Choice>
          <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "10px" }}>
            <Act as="div" go="/waiter-app/table-map" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid var(--ok)", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T1</div>
                <div className="xs text-xs2 m text-ink-3">2 seats</div>
                <div className="xs b" style={{ color: "var(--ok)" }}>Free</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-order" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid var(--pri)", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T2</div>
                <div className="xs text-xs2 m text-ink-3">2 seats</div>
                <div className="xs b" style={{ color: "var(--pri)" }}>Seated · 4m</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-order" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid #6B4FD3", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T3</div>
                <div className="xs text-xs2 m text-ink-3">4 seats</div>
                <div className="xs b" style={{ color: "#6B4FD3" }}>Ordered · 22m</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-order" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid #6B4FD3", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T4</div>
                <div className="xs text-xs2 m text-ink-3">4 seats</div>
                <div className="xs b" style={{ color: "#6B4FD3" }}>Ordered · 48m</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-order" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid #E9A21B", borderRadius: "14px", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T5</div>
                <div className="xs text-xs2 m text-ink-3">6 seats</div>
                <div className="xs b" style={{ color: "#E9A21B" }}>Reserved · 7:30</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/split-bill" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid #D9573B", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T6</div>
                <div className="xs text-xs2 m text-ink-3">4 seats</div>
                <div className="xs b" style={{ color: "#D9573B" }}>Bill · 1h 05</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-map" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid var(--ok)", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T7</div>
                <div className="xs text-xs2 m text-ink-3">4 seats</div>
                <div className="xs b" style={{ color: "var(--ok)" }}>Free</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-order" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid #6B4FD3", borderRadius: "14px", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T8</div>
                <div className="xs text-xs2 m text-ink-3">8 seats</div>
                <div className="xs b" style={{ color: "#6B4FD3" }}>Ordered · 35m</div>
              </div>
            </Act>
            <Act as="div" go="/waiter-app/table-order" className="card text-center" style={{ cursor: "pointer", padding: "12px 6px", border: "2px solid var(--pri)", borderRadius: "50%", aspectRatio: "1", display: "grid", placeItems: "center" }}>
              <div>
                <div className="b font-b lg text-[18px]">T9</div>
                <div className="xs text-xs2 m text-ink-3">2 seats</div>
                <div className="xs b" style={{ color: "var(--pri)" }}>Seated · 1m</div>
              </div>
            </Act>
          </div>
          <div className="mt-4">
            <div className="legend">
              <span>
                <i style={{ background: "var(--ok)" }} />
                Free
              </span>
              <span>
                <i style={{ background: "var(--pri)" }} />
                Seated
              </span>
              <span>
                <i style={{ background: "#6B4FD3" }} />
                Ordered
              </span>
              <span>
                <i style={{ background: "#D9573B" }} />
                Bill
              </span>
              <span>
                <i style={{ background: "#E9A21B" }} />
                Reserved
              </span>
            </div>
          </div>
          <div className="card mt-4">
            <div className="card-b flex items-center gap-2.5" style={{ padding: "12px" }}>
              <span className="sq warn"><Icon name="bell" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="sm text-sm2 b font-b">T6 requested the bill</div>
                <div className="xs text-xs2 m text-ink-3">via QR · 1 min ago</div>
              </div>
              <Act as="button" go="/waiter-app/split-bill" className="btn xs primary"><span>Go</span></Act>
            </div>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/waiter-app/table-map" className="on">
            <Icon name="table" size={23} />
            Tables
          </Act>
          <Act as="a" go="/waiter-app/table-order">
            <Icon name="bag" size={23} />
            Order
          </Act>
          <Act as="a" go="/waiter-app/table-payment">
            <Icon name="card" size={23} />
            Pay
          </Act>
          <Act as="a" go="/waiter-app/waiter-login">
            <Icon name="user" size={23} />
            Shift
          </Act>
        </nav>
      </div>
    </>
  );
}

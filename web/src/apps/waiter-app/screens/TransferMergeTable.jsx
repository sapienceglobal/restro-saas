/* Waiter app · Transfer / merge table
   Converted from the HTML design (assets/js/screens/waiter-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function TransferMergeTable() {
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
        <div className="ps-h">
          <Act as="button" go="/waiter-app/table-map" className="hb" aria-label="Back"><Icon name="chevL" size={20} /></Act>
          <h2>Move table</h2>
        </div>
        <div className="ps-b">
          <Choice as="div" item=":scope>button" className="seg seg-block" role="tablist">
            <button className="on" role="tab">Transfer</button>
            <button role="tab">Merge</button>
          </Choice>
          <div className="card mt-4">
            <div className="card-b flex items-center gap-3">
              <span className="sq"><Icon name="table" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">From Table 4</div>
                <div className="xs text-xs2 m text-ink-3">4 guests · $78.00 · Leo</div>
              </div>
            </div>
          </div>
          <div className="text-center m text-ink-3" style={{ margin: "8px 0" }}><Icon name="arrowR" size={20} /></div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>To table</h3>
          </div>
          <div className="grid gap-4 grid-cols-4" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "8px" }}>
            <button className="btn lg">T1</button>
            <button className="btn lg">T5</button>
            <button className="btn lg soft">T7</button>
            <button className="btn lg">T9</button>
            <button className="btn lg">B1</button>
            <button className="btn lg">B2</button>
            <button className="btn lg">P1</button>
            <button className="btn lg">P2</button>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Server</h3>
          </div>
          <Choice as="div" item=":scope>.opt" className="opts">
            <div className="opt on">
              <div className="flex items-center gap-2.5">
                <span className="av" style={{ background: "#C2501A" }}>LP</span>
                <b className="sm text-sm2">Leo Park (me)</b>
              </div>
            </div>
            <div className="opt">
              <div className="flex items-center gap-2.5">
                <span className="av" style={{ background: "#BE3D6B" }}>MC</span>
                <b className="sm text-sm2">Mia Chen</b>
              </div>
            </div>
          </Choice>
        </div>
        <div className="ps-f">
          <Act as="button" toast="Check moved to T7" className="btn primary lg btn-block">
            <Icon name="swap" size={17} />
            <span>Move to T7</span>
          </Act>
        </div>
      </div>
    </>
  );
}

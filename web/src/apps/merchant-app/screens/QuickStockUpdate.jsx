/* Merchant app · Quick stock update
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function QuickStockUpdate() {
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
          <Act as="button" go="/merchant-app/menu-availability" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Stock update</h2>
        </div>
        <div className="ps-b">
          <div className="card">
            <div className="card-b flex items-center gap-3">
              <span className="sq bad lg"><Icon name="box" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b">Atlantic salmon</div>
                <div className="xs text-xs2 m text-ink-3">On hand 2.1 kg · par 8 kg</div>
              </div>
            </div>
          </div>
          <div className="text-center mt-6">
            <div className="xs text-xs2 m text-ink-3">New count (kg)</div>
            <div className="flex items-center gap-4 justify-center mt-2">
              <button className="hb" style={{ width: "52px", height: "52px" }}><Icon name="minus" size={22} /></button>
              <span style={{ fontSize: "48px", fontWeight: "750" }} className="tnum">6.5</span>
              <button className="hb" style={{ width: "52px", height: "52px" }}><Icon name="plus" size={22} /></button>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Reason</h3>
          </div>
          <Choice as="div" item=":scope>.chip" className="chips">
            <button className="chip on">Delivery received</button>
            <button className="chip">Count</button>
            <button className="chip">Waste</button>
            <button className="chip">Spoilage</button>
          </Choice>
          <div className="mt-4">
            <button className="btn btn-block">
              <Icon name="scan" size={17} />
              <span>Scan barcode</span>
            </button>
          </div>
        </div>
        <div className="ps-f">
          <Act as="button" toast="Stock updated" className="btn primary lg btn-block">
            <Icon name="check" size={17} />
            <span>Save · +4.4 kg</span>
          </Act>
        </div>
      </div>
    </>
  );
}

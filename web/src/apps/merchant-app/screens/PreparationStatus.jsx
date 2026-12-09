/* Merchant app · Preparation status
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PreparationStatus() {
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
          <Act as="button" go="/merchant-app/incoming-orders" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Preparing</h2>
        </div>
        <div className="ps-b">
          <div className="card">
            <div className="card-b">
              <div className="flex items-center justify-between">
                <b>#SR-10492</b>
                <span className="font-[family-name:var(--mono)] text-sm2 b font-b warn-t">08:42</span>
              </div>
              <div className="xs text-xs2 m text-ink-3">Target 15:00 · Ready ~12:57</div>
              <div className="prog mt-3" warn><i style={{ width: "58%" }} /></div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Stations</h3>
          </div>
          <div className="li">
            <span className="sq warn"><Icon name="flame" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Grill</div>
              <div className="xs text-xs2 m text-ink-3">2 × Smash Burger</div>
            </div>
            <span className="badge warn">In progress</span>
          </div>
          <div className="li">
            <span className="sq ok"><Icon name="zap" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Fryer</div>
              <div className="xs text-xs2 m text-ink-3">1 × Truffle Fries</div>
            </div>
            <span className="badge ok">Done</span>
          </div>
          <div className="li">
            <span className="sq ok"><Icon name="utensils" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Bar</div>
              <div className="xs text-xs2 m text-ink-3">2 × Mint Lemonade</div>
            </div>
            <span className="badge ok">Done</span>
          </div>
          <div className="mt-4">
            <Act as="button" toast="Customer notified of new ETA" className="btn btn-block">
              <Icon name="clock" size={17} />
              <span>+5 min (notify customer)</span>
            </Act>
          </div>
        </div>
        <div className="ps-f">
          <Act as="button" go="/merchant-app/ready-for-pickup" className="btn primary lg btn-block">
            <Icon name="check" size={17} />
            <span>Mark ready</span>
          </Act>
        </div>
      </div>
    </>
  );
}

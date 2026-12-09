/* Rider app · Rider availability
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function RiderAvailability() {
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
        <div className="ps-h big"><h2>Hi, Zara 👋</h2></div>
        <div className="ps-b">
          <div className="mx-gcard text-center">
            <div style={{ position: "relative", zIndex: "1" }}>
              <div className="sm text-sm2" style={{ opacity: ".85" }}>You’re</div>
              <div style={{ fontSize: "34px", fontWeight: "750" }}>Online</div>
              <div className="xs text-xs2" style={{ opacity: ".85" }}>since 10:58 AM · Downtown hub</div>
              <div className="mt-4 flex items-center justify-center">
                <label className="tg" style={{ transform: "scale(1.6)" }}>
                  <input type="checkbox" defaultChecked />
                  <i style={{ background: "rgba(255,255,255,.35)" }} />
                </label>
              </div>
            </div>
          </div>
          <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            <div className="card text-center p-3">
              <div className="b font-b lg text-[18px]">7</div>
              <div className="xs text-xs2 m text-ink-3">Trips</div>
            </div>
            <div className="card text-center p-3">
              <div className="b font-b lg text-[18px]">$85</div>
              <div className="xs text-xs2 m text-ink-3">Earned</div>
            </div>
            <div className="card text-center p-3">
              <div className="b font-b lg text-[18px]">3h 44m</div>
              <div className="xs text-xs2 m text-ink-3">Online</div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Status</h3>
          </div>
          <Choice as="div" item=":scope>.opt" className="opts">
            <div className="opt on">
              <div className="b font-b sm text-sm2">Available</div>
              <div className="xs text-xs2 m text-ink-3">Receive new deliveries</div>
            </div>
            <div className="opt">
              <div className="b font-b sm text-sm2">On break</div>
              <div className="xs text-xs2 m text-ink-3">Pause for up to 30 min</div>
            </div>
            <div className="opt">
              <div className="b font-b sm text-sm2">Returning to store</div>
              <div className="xs text-xs2 m text-ink-3">Finish current trip only</div>
            </div>
          </Choice>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Vehicle</h3>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="bike" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">E-bike · Blue</div>
              <div className="xs text-xs2 m text-ink-3">Battery 72% · insulated bag ✓</div>
            </div>
            <Icon name="chevR" size={16} />
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/rider-app/rider-availability" className="on">
            <Icon name="home" size={23} />
            Home
          </Act>
          <Act as="a" go="/rider-app/assigned-deliveries">
            <Icon name="bike" size={23} />
            Deliveries
            <span className="pill-count">2</span>
          </Act>
          <Act as="a" go="/rider-app/rider-earnings">
            <Icon name="wallet" size={23} />
            Earnings
          </Act>
          <Act as="a" go="/rider-app/rider-notifications">
            <Icon name="bell" size={23} />
            Inbox
          </Act>
          <Act as="a" go="/rider-app/rider-support">
            <Icon name="life" size={23} />
            Help
          </Act>
        </nav>
      </div>
    </>
  );
}

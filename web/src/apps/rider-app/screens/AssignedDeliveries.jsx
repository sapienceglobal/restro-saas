/* Rider app · Assigned deliveries
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function AssignedDeliveries() {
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
        <div className="ps-h big"><h2>Deliveries</h2></div>
        <div className="ps-b">
          <div className="card" style={{ border: "2px solid var(--pri)" }}>
            <div className="card-b">
              <div className="flex items-center justify-between">
                <b>New delivery</b>
                <span className="badge warn nd">0:24</span>
              </div>
              <div className="flex items-center gap-2.5 mt-3">
                <span className="sq"><Icon name="store" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="sm text-sm2 b font-b">Downtown · 214 Market St</div>
                  <div className="xs text-xs2 m text-ink-3">Pickup now · ready</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 mt-2">
                <span className="sq bad"><Icon name="pin" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="sm text-sm2 b font-b">55 Valencia St · 2.4 km</div>
                  <div className="xs text-xs2 m text-ink-3">Drop by 1:25 PM</div>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3 sm text-sm2">
                <span className="m text-ink-3">Est. earnings</span>
                <b className="lg text-[18px]">$7.80</b>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <button className="btn f1 flex-1 min-w-0"><span>Decline</span></button>
                <Act as="button" go="/rider-app/pickup-verification" className="btn primary f1 flex-1 min-w-0">
                  <Icon name="check" size={17} />
                  <span>Accept</span>
                </Act>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Queue</h3>
          </div>
          <Act as="div" go="/rider-app/pickup-verification" className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b flex items-center gap-3" style={{ padding: "12px" }}>
              <span className="sq n"><Icon name="bag" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="sm text-sm2 b font-b">#SR-10488</div>
                <div className="xs text-xs2 m text-ink-3">Riverside → 12 Pier Ave · 3.1 km</div>
              </div>
              <span className="badge info">Assigned</span>
            </div>
          </Act>
          <Act as="div" go="/rider-app/pickup-verification" className="card mb10" style={{ marginBottom: "10px" }}>
            <div className="card-b flex items-center gap-3" style={{ padding: "12px" }}>
              <span className="sq n"><Icon name="bag" size={18} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="sm text-sm2 b font-b">#SR-10490</div>
                <div className="xs text-xs2 m text-ink-3">Downtown → 900 Folsom · 1.8 km</div>
              </div>
              <span className="badge info">Queued</span>
            </div>
          </Act>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/rider-app/rider-availability">
            <Icon name="home" size={23} />
            Home
          </Act>
          <Act as="a" go="/rider-app/assigned-deliveries" className="on">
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

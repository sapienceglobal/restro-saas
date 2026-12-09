/* Rider app · Rider notifications
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function RiderNotifications() {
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
        <div className="ps-h big"><h2>Inbox</h2></div>
        <div className="ps-b">
          <div className="li">
            <span className="sq pri"><Icon name="bike" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">New delivery offered</div>
              <div className="xs text-xs2 m text-ink-3">Downtown → 55 Valencia St</div>
            </div>
            <span className="xs text-xs2 m text-ink-3">now</span>
          </div>
          <div className="li">
            <span className="sq info"><Icon name="msg" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Message from Downtown</div>
              <div className="xs text-xs2 m text-ink-3">“Order 488 has 2 bags — check drinks”</div>
            </div>
            <span className="xs text-xs2 m text-ink-3">6m</span>
          </div>
          <div className="li">
            <span className="sq warn"><Icon name="cal" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Shift tomorrow</div>
              <div className="xs text-xs2 m text-ink-3">11:00 AM – 3:00 PM · Downtown</div>
            </div>
            <span className="xs text-xs2 m text-ink-3">1h</span>
          </div>
          <div className="li">
            <span className="sq ok"><Icon name="wallet" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Payout sent</div>
              <div className="xs text-xs2 m text-ink-3">$386.20 to bank •• 4410</div>
            </div>
            <span className="xs text-xs2 m text-ink-3">Mon</span>
          </div>
        </div>
        <nav className="ps-tab">
          <Act as="a" go="/rider-app/rider-availability">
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
          <Act as="a" go="/rider-app/rider-notifications" className="on">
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

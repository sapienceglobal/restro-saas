/* Rider app · Rider support
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function RiderSupport() {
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
        <div className="ps-h big"><h2>Help</h2></div>
        <div className="ps-b">
          <button className="btn danger solid xl btn-block">
            <Icon name="alert" size={20} />
            Emergency · call 911
          </button>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Get help</h3>
          </div>
          <div className="li">
            <span className="sq n"><Icon name="call" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Call store manager</div>
              <div className="xs text-xs2 m text-ink-3">Jordan · Downtown</div>
            </div>
            <Icon name="chevR" size={16} />
          </div>
          <div className="li">
            <span className="sq n"><Icon name="msg" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Chat with dispatch</div>
              <div className="xs text-xs2 m text-ink-3">Avg. reply 1 min</div>
            </div>
            <Icon name="chevR" size={16} />
          </div>
          <div className="li">
            <span className="sq n"><Icon name="flag" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Report an incident</div>
              <div className="xs text-xs2 m text-ink-3">Accident, theft, harassment</div>
            </div>
            <Icon name="chevR" size={16} />
          </div>
          <div className="li">
            <span className="sq n"><Icon name="bike" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Vehicle problem</div>
              <div className="xs text-xs2 m text-ink-3">Flat, battery, breakdown</div>
            </div>
            <Icon name="chevR" size={16} />
          </div>
          <div className="li">
            <span className="sq n"><Icon name="book" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Rider handbook</div>
              <div className="xs text-xs2 m text-ink-3">{"Policies & tips"}</div>
            </div>
            <Icon name="chevR" size={16} />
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
          <Act as="a" go="/rider-app/rider-notifications">
            <Icon name="bell" size={23} />
            Inbox
          </Act>
          <Act as="a" go="/rider-app/rider-support" className="on">
            <Icon name="life" size={23} />
            Help
          </Act>
        </nav>
      </div>
    </>
  );
}

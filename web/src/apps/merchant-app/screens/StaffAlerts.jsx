/* Merchant app · Staff alerts
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function StaffAlerts() {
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
          <Act as="button" go="/merchant-app/dashboard" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Staff alerts</h2>
        </div>
        <div className="ps-b">
          <div className="li">
            <span className="sq bad"><Icon name="monitor" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Bar printer offline</div>
              <div className="xs text-xs2 m text-ink-3">Riverside · 8 min</div>
            </div>
            <button className="btn xs"><span>Fix</span></button>
          </div>
          <div className="li">
            <span className="sq warn"><Icon name="timer" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Ticket #482 over 15 min</div>
              <div className="xs text-xs2 m text-ink-3">Grill station</div>
            </div>
            <button className="btn xs"><span>View</span></button>
          </div>
          <div className="li">
            <span className="sq warn"><Icon name="cash" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Cash variance −$6.40</div>
              <div className="xs text-xs2 m text-ink-3">Register 2 · Ana T.</div>
            </div>
            <button className="btn xs"><span>Review</span></button>
          </div>
          <div className="li">
            <span className="sq info"><Icon name="user" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Leo clocked in late</div>
              <div className="xs text-xs2 m text-ink-3">11:12 AM · 12 min</div>
            </div>
          </div>
          <div className="li">
            <span className="sq bad"><Icon name="wifiOff" size={18} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="sm text-sm2 b font-b">Kiosk A offline</div>
              <div className="xs text-xs2 m text-ink-3">Airport T2</div>
            </div>
            <button className="btn xs"><span>Fix</span></button>
          </div>
        </div>
      </div>
    </>
  );
}

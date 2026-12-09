/* Merchant app · Notifications
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Notifications() {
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
          <Act as="button" go="/merchant-app/profile-permissions" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Notifications</h2>
        </div>
        <div className="ps-b">
          <div className="srow">
            <div className="f1 flex-1 min-w-0">
              <div className="t">New orders</div>
              <div className="d">Loud alert until acknowledged</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0"><div className="t">Order cancellations</div></div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0"><div className="t">Refund requests</div></div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0"><div className="t">Low stock</div></div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0"><div className="t">Device offline</div></div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0"><div className="t">Daily summary (10 PM)</div></div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0"><div className="t">Reviews</div></div>
            <label className="tg">
              <input type="checkbox" />
              <i />
            </label>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Quiet hours</h3>
          </div>
          <div className="srow">
            <div className="f1 flex-1 min-w-0">
              <div className="t">Mute 11 PM – 8 AM</div>
              <div className="d">Except new orders</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

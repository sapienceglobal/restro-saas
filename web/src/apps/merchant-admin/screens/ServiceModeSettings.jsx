/* Merchant Admin · Service mode settings
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function ServiceModeSettings() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Service modes</h1>
          <div className="sub">Control how customers can order at Downtown</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" toast="Service modes updated" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="truck" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Delivery</div>
                <div className="sm text-sm2 m text-ink-3">{"Active on web, app & POS"}</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Minimum order</dt>
              <dd>$15.00</dd>
              <dt>Delivery fee</dt>
              <dd>Zone based</dd>
              <dt>Quoted time</dt>
              <dd>35–45 min</dd>
              <dt>Fleet</dt>
              <dd>In-house + Uber Direct</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="bag" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Pickup</div>
                <div className="sm text-sm2 m text-ink-3">{"Active on web, app & POS"}</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Prep time</dt>
              <dd>15 min</dd>
              <dt>Scheduling</dt>
              <dd>Up to 7 days</dd>
              <dt>Curbside</dt>
              <dd>Enabled</dd>
              <dt>Slot capacity</dt>
              <dd>12 / 15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="utensils" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Dine-in</div>
                <div className="sm text-sm2 m text-ink-3">{"Active on web, app & POS"}</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Tables</dt>
              <dd>24</dd>
              <dt>Service charge</dt>
              <dd>10% for 6+ guests</dd>
              <dt>Waiter app</dt>
              <dd>Enabled</dd>
              <dt>Courses</dt>
              <dd>Starters → Mains → Dessert</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="qr" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">QR table ordering</div>
                <div className="sm text-sm2 m text-ink-3">{"Active on web, app & POS"}</div>
              </div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Session timeout</dt>
              <dd>3 h</dd>
              <dt>Pay at table</dt>
              <dd>Enabled</dd>
              <dt>Call waiter</dt>
              <dd>Enabled</dd>
              <dt>Order approval</dt>
              <dd>Auto-accept</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="brief" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Catering</div>
                <div className="sm text-sm2 m text-ink-3">Disabled · requires Professional add-on</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Lead time</dt>
              <dd>48 h</dd>
              <dt>Min. guests</dt>
              <dd>20</dd>
              <dt>Deposit</dt>
              <dd>30%</dd>
              <dt>Approval</dt>
              <dd>Manual</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq n lg"><Icon name="monitor" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Kiosk</div>
                <div className="sm text-sm2 m text-ink-3">Disabled · requires Professional add-on</div>
              </div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Devices</dt>
              <dd>0 paired</dd>
              <dt>Payment</dt>
              <dd>Card only</dd>
              <dt>Upsells</dt>
              <dd>On</dd>
              <dt>Language</dt>
              <dd>EN, ES</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

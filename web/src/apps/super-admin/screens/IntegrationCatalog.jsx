/* Super Admin · Integration catalog
   Converted from the HTML design (assets/js/screens/super-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function IntegrationCatalog() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Integration catalog</h1>
          <div className="sub">Partner apps available to tenants</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add integration</span>
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <Choice as="div" item=":scope>.chip" className="chips">
          <button className="chip on">All</button>
          <button className="chip">Delivery</button>
          <button className="chip">Payments</button>
          <button className="chip">Accounting</button>
          <button className="chip">Marketing</button>
          <button className="chip">Hardware</button>
          <button className="chip">Reservations</button>
        </Choice>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="truck" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Uber Eats</div>
              <div className="sm text-sm2 m text-ink-3">Delivery · 1,840 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="truck" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">DoorDash</div>
              <div className="sm text-sm2 m text-ink-3">Delivery · 1,610 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="truck" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Deliveroo</div>
              <div className="sm text-sm2 m text-ink-3">Delivery · 420 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="doc" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">QuickBooks</div>
              <div className="sm text-sm2 m text-ink-3">Accounting · 980 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="doc" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Xero</div>
              <div className="sm text-sm2 m text-ink-3">Accounting · 760 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="mail" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Mailchimp</div>
              <div className="sm text-sm2 m text-ink-3">Marketing · 540 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="msg" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Twilio</div>
              <div className="sm text-sm2 m text-ink-3">Messaging · 3,200 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="printer" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Epson ePOS</div>
              <div className="sm text-sm2 m text-ink-3">Hardware · 2,010 installs</div>
            </div>
            <label className="tg">
              <input type="checkbox" defaultChecked />
              <i />
            </label>
          </div>
        </div>
        <div className="card">
          <div className="card-b flex items-center gap-3">
            <span className="sq n lg"><Icon name="cal" size={22} /></span>
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">OpenTable</div>
              <div className="sm text-sm2 m text-ink-3">Reservations · 230 installs</div>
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

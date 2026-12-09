/* Merchant Admin · Opening hours / holidays
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function OpeningHoursHolidays() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Opening hours</h1>
          <div className="sub">Downtown · applies to all service modes unless overridden</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="copy" size={17} />
            <span>Copy to locations</span>
          </button>
          <Act as="button" toast="Hours saved" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h">
            <div><h3>Weekly schedule</h3></div>
            <div className="flex items-center gap-2">
              <Choice as="div" item=":scope>button" className="seg" role="tablist">
                <button className="on" role="tab">Store</button>
                <button role="tab">Delivery</button>
                <button role="tab">Pickup</button>
              </Choice>
            </div>
          </div>
          <div className="card-b">
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Monday</div>
              <label className="tg">
                <input type="checkbox" />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <span className="m text-ink-3 sm text-sm2">Closed</span>
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Tuesday</div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:00 AM" />
                <span className="m text-ink-3">–</span>
                <input className="inp sm" style={{ width: "110px" }} defaultValue="10:00 PM" />
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Wednesday</div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:00 AM" />
                <span className="m text-ink-3">–</span>
                <input className="inp sm" style={{ width: "110px" }} defaultValue="10:00 PM" />
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Thursday</div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:00 AM" />
                <span className="m text-ink-3">–</span>
                <input className="inp sm" style={{ width: "110px" }} defaultValue="10:00 PM" />
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Friday</div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:00 AM" />
                <span className="m text-ink-3">–</span>
                <input className="inp sm" style={{ width: "110px" }} defaultValue="10:00 PM" />
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Saturday</div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:00 AM" />
                <span className="m text-ink-3">–</span>
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:30 PM" />
                <span className="tag">+ Brunch 9:00–11:00</span>
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
            <div className="srow">
              <div style={{ width: "120px" }} className="b font-b">Sunday</div>
              <label className="tg">
                <input type="checkbox" defaultChecked />
                <i />
              </label>
              <div className="flex items-center gap-2 f1 flex-1 min-w-0 flex-wrap">
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:00 AM" />
                <span className="m text-ink-3">–</span>
                <input className="inp sm" style={{ width: "110px" }} defaultValue="11:30 PM" />
                <span className="tag">+ Brunch 9:00–11:00</span>
              </div>
              <button className="btn sm ghost icon" aria-label="Add time range"><Icon name="plus" size={15} /></button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h">
              <div><h3>{"Holidays & special hours"}</h3></div>
              <div className="flex items-center gap-2">
                <button className="btn sm">
                  <Icon name="plus" size={15} />
                  <span>Add</span>
                </button>
              </div>
            </div>
            <div className="card-b">
              <div className="li">
                <span className="sq bad"><Icon name="cal" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Thanksgiving</div>
                  <div className="s">Thu, Nov 26</div>
                </div>
                <div className="r"><span className="sm text-sm2 b font-b">Closed</span></div>
              </div>
              <div className="li">
                <span className="sq warn"><Icon name="cal" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Christmas Eve</div>
                  <div className="s">Thu, Dec 24</div>
                </div>
                <div className="r"><span className="sm text-sm2 b font-b">11:00 – 18:00</span></div>
              </div>
              <div className="li">
                <span className="sq bad"><Icon name="cal" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Christmas Day</div>
                  <div className="s">Fri, Dec 25</div>
                </div>
                <div className="r"><span className="sm text-sm2 b font-b">Closed</span></div>
              </div>
              <div className="li">
                <span className="sq warn"><Icon name="cal" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">New Year’s Eve</div>
                  <div className="s">Thu, Dec 31</div>
                </div>
                <div className="r"><span className="sm text-sm2 b font-b">11:00 – 02:00</span></div>
              </div>
            </div>
          </div>
          <div className="alert info">
            <Icon name="info" size={18} />
            <div className="f1 flex-1 min-w-0">
              <b>Customers see this</b>
              Storefront shows “Opens Thursday at 11:00 AM” when closed and allows scheduled orders up to 7 days ahead.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

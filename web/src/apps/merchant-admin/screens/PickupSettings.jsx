/* Merchant Admin · Pickup settings
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PickupSettings() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Pickup settings</h1>
          <div className="sub">Downtown</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Act as="button" toast="Pickup settings saved" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-h"><div><h3>Timing</h3></div></div>
          <div className="card-b">
            <div className="form">
              <div className="field">
                <label>Default prep time</label>
                <div className="inp-g">
                  <input className="inp" placeholder="" defaultValue="15" />
                  <span className="suf">min</span>
                </div>
              </div>
              <div className="field">
                <label>Slot length</label>
                <select className="sel">
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                </select>
              </div>
              <div className="field">
                <label>Orders per slot</label>
                <input className="inp" type="number" placeholder="" defaultValue="12" />
                <div className="hint">Slots fill and become unavailable to customers</div>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Allow scheduled pickup</div>
                  <div className="d">Up to 7 days ahead</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="srow">
                <div className="f1 flex-1 min-w-0">
                  <div className="t">Curbside pickup</div>
                  <div className="d">{"Customer shares car details & taps “I’m here”"}</div>
                </div>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Today’s slot capacity</h3></div></div>
          <div className="card-b">
            <div className="grid gap-4 grid-cols-4" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">11:00</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">3/12</div>
                <div className="prog sm"><i style={{ width: "25%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">11:15</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">5/12</div>
                <div className="prog sm"><i style={{ width: "41.66666666666667%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">11:30</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">8/12</div>
                <div className="prog sm"><i style={{ width: "66.66666666666666%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">11:45</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">10/12</div>
                <div className="prog warn sm"><i style={{ width: "83.33333333333334%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">12:00</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">12/12</div>
                <div className="prog bad sm"><i style={{ width: "100%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">12:15</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">12/12</div>
                <div className="prog bad sm"><i style={{ width: "100%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">12:30</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">11/12</div>
                <div className="prog warn sm"><i style={{ width: "91.66666666666666%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">12:45</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">9/12</div>
                <div className="prog warn sm"><i style={{ width: "75%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">1:00</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">7/12</div>
                <div className="prog sm"><i style={{ width: "58.333333333333336%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">1:15</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">4/12</div>
                <div className="prog sm"><i style={{ width: "33.33333333333333%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">1:30</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">2/12</div>
                <div className="prog sm"><i style={{ width: "16.666666666666664%" }} /></div>
              </div>
              <div className="card tint p-3">
                <div className="sm text-sm2 b font-b">1:45</div>
                <div className="xs text-xs2 m text-ink-3 mb-2">1/12</div>
                <div className="prog sm"><i style={{ width: "8.333333333333332%" }} /></div>
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Pickup instructions</h3></div></div>
          <div className="card-b">
            <textarea className="ta" rows="3" placeholder="" defaultValue="Pickup shelf is on the left as you enter. Show your order number to staff. Curbside: park in bays 1–3." />
          </div>
        </div>
      </div>
    </>
  );
}

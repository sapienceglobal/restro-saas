/* Kitchen Display · KDS station configuration
   Converted from the HTML design (assets/js/screens/kds.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function KdsStationConfiguration() {
  return (
    <>
      <div className="t-dark" style={{ height: "100%", minHeight: "600px" }}>
        <div className="kds">
          <div className="kds-top">
            <span className="logo">S</span>
            <div>
              <div className="b font-b text-md2">Station settings</div>
              <div className="xs text-xs2 m text-ink-3">Downtown · KDS-01</div>
            </div>
            <Act as="button" go="/kds/kds-station-queue" className="btn sm">
              <Icon name="arrowL" size={15} />
              <span>Back</span>
            </Act>
            <div className="ml-auto flex items-center gap-3">
              <span className="flex items-center gap-1.5 sm text-sm2">
                <Icon name="timer" size={16} />
                {"Avg "}
                <b>8:41</b>
              </span>
              <span className="badge ok">Live</span>
              <span className="font-[family-name:var(--mono)] text-sm2 b font-b lg text-[18px]">12:42</span>
            </div>
          </div>
          <div style={{ padding: "20px 20px 110px", overflow: "auto" }}>
            <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
              <div className="card">
                <div className="card-h"><h3>This device</h3></div>
                <div className="card-b">
                  <dl className="kv">
                    <dt>Device</dt>
                    <dd>KDS-01 · iPad Pro 12.9</dd>
                    <dt>Paired</dt>
                    <dd>Nov 2, 2026</dd>
                    <dt>Network</dt>
                    <dd>Kitchen-5G · strong</dd>
                    <dt>Version</dt>
                    <dd>4.12.0</dd>
                  </dl>
                  <div className="mt-4">
                    <div className="field">
                      <label>Station</label>
                      <select className="sel" defaultValue="Grill">
                        <option>Grill</option>
                        <option>Fryer</option>
                        <option>Pizza oven</option>
                        <option>Cold / Poke</option>
                        <option>Bar</option>
                        <option>Expo</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-h"><h3>Display</h3></div>
                <div className="card-b">
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Layout</div></div>
                    <Choice as="div" item=":scope>button" className="seg" role="tablist">
                      <button className="on" role="tab">Tiles</button>
                      <button role="tab">Rails</button>
                      <button role="tab">Split</button>
                    </Choice>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Theme</div></div>
                    <Choice as="div" item=":scope>button" className="seg" role="tablist">
                      <button className="on" role="tab">Dark</button>
                      <button role="tab">Light</button>
                    </Choice>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Font size</div></div>
                    <Choice as="div" item=":scope>button" className="seg" role="tablist">
                      <button role="tab">M</button>
                      <button className="on" role="tab">L</button>
                      <button role="tab">XL</button>
                    </Choice>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Show modifiers in colour</div></div>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Auto-bump after expo</div></div>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-h"><h3>Timers</h3></div>
                <div className="card-b">
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Warning after</div></div>
                    <div className="inp-g" style={{ width: "120px" }}>
                      <input className="inp" placeholder="" defaultValue="8" />
                      <span className="suf">min</span>
                    </div>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Late after</div></div>
                    <div className="inp-g" style={{ width: "120px" }}>
                      <input className="inp" placeholder="" defaultValue="15" />
                      <span className="suf">min</span>
                    </div>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Sound on new ticket</div></div>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Flash when late</div></div>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-h"><h3>Routing</h3></div>
                <div className="card-b">
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Mains</div></div>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Burgers</div></div>
                    <label className="tg">
                      <input type="checkbox" defaultChecked />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Starters</div></div>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Pizza</div></div>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Bowls</div></div>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </div>
                  <div className="srow">
                    <div className="f1 flex-1 min-w-0"><div className="t">Drinks</div></div>
                    <label className="tg">
                      <input type="checkbox" />
                      <i />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Merchant Admin · Kitchen station setup
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";

export default function KitchenStationSetup() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Kitchen stations</h1>
          <div className="sub">Downtown · 6 stations · 5 KDS screens · 3 printers</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add station</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="flame" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Grill</div>
                <div className="sm text-sm2 m text-ink-3">KDS-01 · iPad Pro</div>
              </div>
              <span className="badge ok">Online</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Routes</dt>
              <dd>Mains, Burgers</dd>
              <dt>Target time</dt>
              <dd>12 min</dd>
              <dt>Alert at</dt>
              <dd>15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost">
              <Icon name="printer" size={15} />
              <span>Test print</span>
            </button>
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="zap" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Fryer</div>
                <div className="sm text-sm2 m text-ink-3">Printer · Epson TM-T88</div>
              </div>
              <span className="badge ok">Online</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Routes</dt>
              <dd>Starters, Sides</dd>
              <dt>Target time</dt>
              <dd>12 min</dd>
              <dt>Alert at</dt>
              <dd>15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost">
              <Icon name="printer" size={15} />
              <span>Test print</span>
            </button>
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="flame" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Pizza oven</div>
                <div className="sm text-sm2 m text-ink-3">KDS-02 · Android</div>
              </div>
              <span className="badge ok">Online</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Routes</dt>
              <dd>Pizza</dd>
              <dt>Target time</dt>
              <dd>12 min</dd>
              <dt>Alert at</dt>
              <dd>15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost">
              <Icon name="printer" size={15} />
              <span>Test print</span>
            </button>
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="box" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Cold / Poke</div>
                <div className="sm text-sm2 m text-ink-3">KDS-03 · iPad</div>
              </div>
              <span className="badge ok">Online</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Routes</dt>
              <dd>Bowls, Salads</dd>
              <dt>Target time</dt>
              <dd>12 min</dd>
              <dt>Alert at</dt>
              <dd>15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost">
              <Icon name="printer" size={15} />
              <span>Test print</span>
            </button>
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq bad lg"><Icon name="utensils" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Bar</div>
                <div className="sm text-sm2 m text-ink-3">Printer · Star TSP</div>
              </div>
              <span className="badge bad">Offline</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Routes</dt>
              <dd>Drinks</dd>
              <dt>Target time</dt>
              <dd>12 min</dd>
              <dt>Alert at</dt>
              <dd>15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost">
              <Icon name="printer" size={15} />
              <span>Test print</span>
            </button>
            <button className="btn sm">
              <Icon name="sliders" size={15} />
              <span>Configure</span>
            </button>
          </div>
        </div>
        <div className="card">
          <div className="card-b">
            <div className="flex items-center gap-3">
              <span className="sq lg"><Icon name="checkc" size={22} /></span>
              <div className="f1 flex-1 min-w-0">
                <div className="b font-b text-md2">Expo</div>
                <div className="sm text-sm2 m text-ink-3">{"KDS-04 · 22\" screen"}</div>
              </div>
              <span className="badge ok">Online</span>
            </div>
            <div className="dvd" />
            <dl className="kv">
              <dt>Routes</dt>
              <dd>All (expediter)</dd>
              <dt>Target time</dt>
              <dd>12 min</dd>
              <dt>Alert at</dt>
              <dd>15 min</dd>
            </dl>
          </div>
          <div className="card-f">
            <button className="btn sm ghost">
              <Icon name="printer" size={15} />
              <span>Test print</span>
            </button>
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

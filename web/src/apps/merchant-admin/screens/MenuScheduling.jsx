/* Merchant Admin · Menu scheduling
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Choice } from "@/components/admin/runtime";

export default function MenuScheduling() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Menu scheduling</h1>
          <div className="sub">Which menus are live, when — per location and channel</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn primary">
            <Icon name="plus" size={17} />
            <span>New schedule</span>
          </button>
        </div>
      </div>
      <div className="card">
        <div className="card-h"><div><h3>Weekday schedule · Downtown</h3></div></div>
        <div className="card-b">
          <div className="flex items-center gap-2 mb-3">
            <Choice as="div" item=":scope>button" className="seg" role="tablist">
              <button className="on" role="tab">Mon–Thu</button>
              <button role="tab">Fri</button>
              <button role="tab">Sat</button>
              <button role="tab">Sun</button>
            </Choice>
          </div>
          <div style={{ overflow: "auto" }}>
            <div style={{ minWidth: "640px" }}>
              <div className="flex items-center xs text-xs2 m text-ink-3" style={{ paddingLeft: "130px" }}>
                <div className="f1 flex-1 min-w-0">6a</div>
                <div className="f1 flex-1 min-w-0">8a</div>
                <div className="f1 flex-1 min-w-0">10a</div>
                <div className="f1 flex-1 min-w-0">12p</div>
                <div className="f1 flex-1 min-w-0">2p</div>
                <div className="f1 flex-1 min-w-0">4p</div>
                <div className="f1 flex-1 min-w-0">6p</div>
                <div className="f1 flex-1 min-w-0">8p</div>
                <div className="f1 flex-1 min-w-0">10p</div>
                <div className="f1 flex-1 min-w-0">12a</div>
              </div>
              <div className="flex items-center" style={{ height: "48px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "130px" }} className="b font-b sm text-sm2">Breakfast</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%", background: "repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),var(--line) calc(10% - 1px) 10%)" }}>
                  <div style={{ position: "absolute", top: "10px", bottom: "10px", left: "5%", width: "25%", background: "#E9A21B", borderRadius: "8px", color: "#fff", fontSize: "12px", fontWeight: "600", padding: "5px 10px" }}>
                    Breakfast
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "48px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "130px" }} className="b font-b sm text-sm2">Lunch</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%", background: "repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),var(--line) calc(10% - 1px) 10%)" }}>
                  <div style={{ position: "absolute", top: "10px", bottom: "10px", left: "25%", width: "30%", background: "var(--pri)", borderRadius: "8px", color: "#fff", fontSize: "12px", fontWeight: "600", padding: "5px 10px" }}>
                    Lunch
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "48px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "130px" }} className="b font-b sm text-sm2">Happy hour</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%", background: "repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),var(--line) calc(10% - 1px) 10%)" }}>
                  <div style={{ position: "absolute", top: "10px", bottom: "10px", left: "50%", width: "10%", background: "#6B4FD3", borderRadius: "8px", color: "#fff", fontSize: "12px", fontWeight: "600", padding: "5px 10px" }}>
                    Happy hour
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "48px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "130px" }} className="b font-b sm text-sm2">Dinner</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%", background: "repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),var(--line) calc(10% - 1px) 10%)" }}>
                  <div style={{ position: "absolute", top: "10px", bottom: "10px", left: "55%", width: "30%", background: "#D9573B", borderRadius: "8px", color: "#fff", fontSize: "12px", fontWeight: "600", padding: "5px 10px" }}>
                    Dinner
                  </div>
                </div>
              </div>
              <div className="flex items-center" style={{ height: "48px", borderBottom: "1px solid var(--line)" }}>
                <div style={{ width: "130px" }} className="b font-b sm text-sm2">Late night</div>
                <div className="f1 flex-1 min-w-0" style={{ position: "relative", height: "100%", background: "repeating-linear-gradient(90deg,transparent 0 calc(10% - 1px),var(--line) calc(10% - 1px) 10%)" }}>
                  <div style={{ position: "absolute", top: "10px", bottom: "10px", left: "80%", width: "15%", background: "#2A65AA", borderRadius: "8px", color: "#fff", fontSize: "12px", fontWeight: "600", padding: "5px 10px" }}>
                    Late night
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-4">
        <div className="card">
          <div className="card-h"><div><h3>Breakfast</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>Items</dt>
              <dd>18</dd>
              <dt>Channels</dt>
              <dd>All</dd>
              <dt>Locations</dt>
              <dd>All 3</dd>
            </dl>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Lunch</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>Items</dt>
              <dd>18</dd>
              <dt>Channels</dt>
              <dd>All</dd>
              <dt>Locations</dt>
              <dd>All 3</dd>
            </dl>
          </div>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Happy hour</h3></div></div>
          <div className="card-b">
            <dl className="kv">
              <dt>Items</dt>
              <dd>18</dd>
              <dt>Channels</dt>
              <dd>All</dd>
              <dt>Locations</dt>
              <dd>All 3</dd>
            </dl>
          </div>
        </div>
      </div>
    </>
  );
}

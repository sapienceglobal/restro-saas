/* Merchant Admin · Delivery zones / fees
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function DeliveryZonesFees() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Delivery zones</h1>
          <div className="sub">Downtown · 3 zones</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="edit" size={17} />
            <span>Draw zone</span>
          </button>
          <Act as="button" toast="Zones published" className="btn primary">
            <Icon name="check" size={17} />
            <span>Save</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card !p-0">
          <div className="card-b">
            <div className="map" style={{ height: "460px" }}>
              <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                <rect width="400" height="260" fill="#E8EDE6" />
                <path d="M0 190 C80 170 120 230 210 205 S330 160 400 175 V260 H0z" fill="#CFE3EE" />
                <rect x="250" y="20" width="90" height="60" rx="8" fill="#D6E8CF" />
                <rect x="40" y="40" width="60" height="40" rx="6" fill="#D6E8CF" />
                <g stroke="#fff" strokeLinecap="round">
                  <path d="M-10 120 H410" strokeWidth="10" />
                  <path d="M150 -10 V270" strokeWidth="10" />
                  <path d="M-10 60 L410 100" strokeWidth="6" />
                  <path d="M300 -10 L260 270" strokeWidth="6" />
                  <path d="M60 -10 L90 270" strokeWidth="4" />
                  <path d="M-10 160 H230" strokeWidth="4" />
                  <path d="M200 20 H380" strokeWidth="4" />
                </g>
                <g stroke="#F3D98B" strokeLinecap="round"><path d="M-10 120 H410" strokeWidth="3" /></g>
                <circle cx="200" cy="130" r="55" style={{ fill: "var(--pri)", fillOpacity: ".1", stroke: "var(--pri)" }} strokeWidth="1.5" strokeDasharray="6 5" />
                <circle cx="200" cy="130" r="100" style={{ fill: "#E9A21B", fillOpacity: ".1", stroke: "#E9A21B" }} strokeWidth="1.5" strokeDasharray="6 5" />
                <circle cx="200" cy="130" r="150" style={{ fill: "#6B4FD3", fillOpacity: ".1", stroke: "#6B4FD3" }} strokeWidth="1.5" strokeDasharray="6 5" />
                <g transform="translate(200,130)">
                  <circle r="16" style={{ fill: "#1D2125", opacity: ".18" }} />
                  <circle r="8" style={{ fill: "#1D2125" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Downtown</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-b">
              <div className="flex items-center gap-2.5">
                <i className="dot" style={{ background: "var(--pri)", width: "12px", height: "12px" }} />
                <b className="f1 flex-1 min-w-0">Zone A · Core</b>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div className="field">
                  <label>Fee</label>
                  <div className="inp-g">
                    <span className="pre">$</span>
                    <input className="inp" placeholder="" defaultValue="1.99" />
                  </div>
                </div>
                <div className="field">
                  <label>Min order</label>
                  <div className="inp-g">
                    <span className="pre">$</span>
                    <input className="inp" placeholder="" defaultValue="10" />
                  </div>
                </div>
                <div className="field">
                  <label>ETA</label>
                  <input className="inp" type="text" placeholder="" defaultValue="25–35 min" />
                </div>
              </div>
              <div className="xs text-xs2 m text-ink-3 mt-2">0–2 km radius · free delivery over $60</div>
            </div>
          </div>
          <div className="card">
            <div className="card-b">
              <div className="flex items-center gap-2.5">
                <i className="dot" style={{ background: "#E9A21B", width: "12px", height: "12px" }} />
                <b className="f1 flex-1 min-w-0">Zone B · City</b>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div className="field">
                  <label>Fee</label>
                  <div className="inp-g">
                    <span className="pre">$</span>
                    <input className="inp" placeholder="" defaultValue="3.99" />
                  </div>
                </div>
                <div className="field">
                  <label>Min order</label>
                  <div className="inp-g">
                    <span className="pre">$</span>
                    <input className="inp" placeholder="" defaultValue="15" />
                  </div>
                </div>
                <div className="field">
                  <label>ETA</label>
                  <input className="inp" type="text" placeholder="" defaultValue="35–45 min" />
                </div>
              </div>
              <div className="xs text-xs2 m text-ink-3 mt-2">2–5 km radius · free delivery over $60</div>
            </div>
          </div>
          <div className="card">
            <div className="card-b">
              <div className="flex items-center gap-2.5">
                <i className="dot" style={{ background: "#6B4FD3", width: "12px", height: "12px" }} />
                <b className="f1 flex-1 min-w-0">Zone C · Outer</b>
                <label className="tg">
                  <input type="checkbox" defaultChecked />
                  <i />
                </label>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div className="field">
                  <label>Fee</label>
                  <div className="inp-g">
                    <span className="pre">$</span>
                    <input className="inp" placeholder="" defaultValue="6.99" />
                  </div>
                </div>
                <div className="field">
                  <label>Min order</label>
                  <div className="inp-g">
                    <span className="pre">$</span>
                    <input className="inp" placeholder="" defaultValue="25" />
                  </div>
                </div>
                <div className="field">
                  <label>ETA</label>
                  <input className="inp" type="text" placeholder="" defaultValue="45–60 min" />
                </div>
              </div>
              <div className="xs text-xs2 m text-ink-3 mt-2">5–8 km radius · free delivery over $60</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

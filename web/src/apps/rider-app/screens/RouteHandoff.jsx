/* Rider app · Route handoff
   Converted from the HTML design (assets/js/screens/rider-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function RouteHandoff() {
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
        <div style={{ position: "absolute", inset: "0" }}>
          <div className="map" style={{ height: "844px" }}>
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
              <polyline points="150,140 150,110 230,100 280,70" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
              <polyline points="150,140 150,110 230,100 280,70" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
              <g transform="translate(150,140)">
                <circle r="16" style={{ fill: "var(--pri)", opacity: ".18" }} />
                <circle r="8" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                <g transform="translate(0,-22)">
                  <rect x="-18.8" y="-12" width="37.6" height="22" rx="11" fill="#1D2125" />
                  <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>You</text>
                </g>
              </g>
              <g transform="translate(280,70)">
                <circle r="11" style={{ fill: "#D9573B", opacity: ".18" }} />
                <circle r="6" style={{ fill: "#D9573B" }} stroke="#fff" strokeWidth="2.5" />
                <g transform="translate(0,-22)">
                  <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                  <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Aisha K.</text>
                </g>
              </g>
            </svg>
          </div>
        </div>
        <div style={{ position: "absolute", top: "56px", left: "16px", right: "16px" }} className="card">
          <div className="card-b flex items-center gap-2.5" style={{ padding: "12px" }}>
            <Icon name="arrowUR" size={22} />
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b">Turn right on Valencia St</div>
              <div className="xs text-xs2 m text-ink-3">400 m · ETA 1:19 PM</div>
            </div>
          </div>
        </div>
        <div className="sheet">
          <div className="flex items-center justify-between">
            <div>
              <div className="b font-b">55 Valencia St, Apt 4B</div>
              <div className="xs text-xs2 m text-ink-3">Leave at door · side door on 14th</div>
            </div>
            <span className="lg text-[18px] b font-b">6 min</span>
          </div>
          <div className="grid gap-4 grid-cols-3 mt-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
            <button className="btn">
              <Icon name="nav" size={17} />
              <span>Maps</span>
            </button>
            <button className="btn">
              <Icon name="call" size={17} />
              <span>Call</span>
            </button>
            <button className="btn">
              <Icon name="msg" size={17} />
              <span>Chat</span>
            </button>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Act as="button" go="/rider-app/failed-delivery" className="btn lg f1 flex-1 min-w-0">
              <Icon name="alert" size={17} />
              <span>Problem</span>
            </Act>
            <Act as="button" go="/rider-app/delivery-proof" className="btn primary lg f1 flex-1 min-w-0">
              <Icon name="pin" size={17} />
              <span>Arrived</span>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

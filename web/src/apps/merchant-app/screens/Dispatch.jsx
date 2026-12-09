/* Merchant app · Dispatch
   Converted from the HTML design (assets/js/screens/merchant-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function Dispatch() {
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
          <Act as="button" go="/merchant-app/ready-for-pickup" className="hb" aria-label="Back">
            <Icon name="chevL" size={20} />
          </Act>
          <h2>Dispatch</h2>
        </div>
        <div className="ps-b">
          <div className="map" style={{ height: "200px" }}>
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
              <g transform="translate(150,120)">
                <circle r="11" style={{ fill: "#1D2125", opacity: ".18" }} />
                <circle r="6" style={{ fill: "#1D2125" }} stroke="#fff" strokeWidth="2.5" />
                <g transform="translate(0,-22)">
                  <rect x="-26" y="-12" width="52" height="22" rx="11" fill="#1D2125" />
                  <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Store</text>
                </g>
              </g>
              <g transform="translate(230,70)">
                <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                <g transform="translate(0,-22)">
                  <rect x="-22.4" y="-12" width="44.8" height="22" rx="11" fill="#1D2125" />
                  <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Zara</text>
                </g>
              </g>
              <g transform="translate(90,190)">
                <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                <g transform="translate(0,-22)">
                  <rect x="-18.8" y="-12" width="37.6" height="22" rx="11" fill="#1D2125" />
                  <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Leo</text>
                </g>
              </g>
            </svg>
          </div>
          <div className="flex items-center justify-between mt-5 mb-3">
            <h3 style={{ fontSize: "16.5px", fontWeight: "680" }}>Assign #SR-10492</h3>
          </div>
          <Choice as="div" item=":scope>.opt" className="opts">
            <div className="opt on">
              <div className="flex items-center gap-2.5">
                <span className="av" style={{ background: "#2E8B57" }}>LP</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="b font-b sm text-sm2">Leo Park</div>
                  <div className="xs text-xs2 m text-ink-3">At store · ★ 4.9</div>
                </div>
                <span className="badge ok">Available</span>
              </div>
            </div>
            <div className="opt">
              <div className="flex items-center gap-2.5">
                <span className="av" style={{ background: "#B8860B" }}>ZA</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="b font-b sm text-sm2">Zara Ali</div>
                  <div className="xs text-xs2 m text-ink-3">Back in 4 min · 1 active</div>
                </div>
                <span className="badge warn">Busy</span>
              </div>
            </div>
            <div className="opt">
              <div className="flex items-center gap-2.5">
                <span className="sq n"><Icon name="truck" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="b font-b sm text-sm2">Uber Direct</div>
                  <div className="xs text-xs2 m text-ink-3">$6.40 · pickup in 9 min</div>
                </div>
              </div>
            </div>
          </Choice>
        </div>
        <div className="ps-f">
          <Act as="button" toast="Leo assigned · customer notified" className="btn primary lg btn-block">
            <Icon name="bike" size={17} />
            <span>Assign Leo</span>
          </Act>
        </div>
      </div>
    </>
  );
}

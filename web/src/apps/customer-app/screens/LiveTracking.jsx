/* Customer app · Live tracking
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function LiveTracking() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap">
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
                <polyline points="160,150 205,150 205,110 250,70" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
                <polyline points="160,150 205,150 205,110 250,70" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
                <g transform="translate(160,150)">
                  <circle r="11" style={{ fill: "#1B0D0A", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "#1B0D0A" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Masala</text>
                  </g>
                </g>
                <g transform="translate(205,110)">
                  <circle r="16" style={{ fill: "#7A1420", opacity: ".18" }} />
                  <circle r="8" style={{ fill: "#7A1420" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-22.4" y="-12" width="44.8" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Zara</text>
                  </g>
                </g>
                <g transform="translate(250,70)">
                  <circle r="11" style={{ fill: "#F2B33D", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "#F2B33D" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-18.8" y="-12" width="37.6" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>You</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
          <div style={{ position: "relative" }}>
            <div className="ps-sb">
              <span>9:41</span>
              <span className="r">
                <Icon name="signal" size={16} />
                <Icon name="wifi" size={16} />
                <Icon name="battery" size={22} />
              </span>
            </div>
          </div>
          <div style={{ position: "absolute", top: "58px", left: "16px", right: "16px" }} className="flex items-center justify-between">
            <Act as="button" go="/customer-app/order-history" className="cx-ib" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <Act as="button" go="/customer-app/support" className="cx-ib" aria-label="Help">
              <Icon name="help" size={19} />
            </Act>
          </div>
          <div className="sheet" style={{ background: "var(--t-bg)" }}>
            <div className="flex items-center justify-between">
              <div>
                <div className="xs text-xs2 mut">Arriving in</div>
                <div style={{ fontSize: "32px", fontWeight: "900", letterSpacing: "-.03em" }}>6 min</div>
              </div>
              <span className="cx-ostat t-blue">On the way</span>
            </div>
            <div className="mt-3">
              <div className="steps">
                <span className="step done">
                  <i><Icon name="check" size={13} /></i>
                  <span className="hide-m" />
                </span>
                <span className="step-sep done" />
                <span className="step done">
                  <i><Icon name="check" size={13} /></i>
                  <span className="hide-m" />
                </span>
                <span className="step-sep done" />
                <span className="step now">
                  <i>3</i>
                  <span className="hide-m" />
                </span>
                <span className="step-sep" />
                <span className="step">
                  <i>4</i>
                  <span className="hide-m" />
                </span>
              </div>
            </div>
            <div className="cx-card mt-3">
              <div className="cx-li">
                <span className="av" style={{ background: "#B8860B" }}>ZA</span>
                <div className="tx2">
                  <b>Zara · Blue e-bike</b>
                  <small>
                    <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                      <Icon name="starf" size={11} />
                      <Icon name="starf" size={11} />
                      <Icon name="starf" size={11} />
                      <Icon name="starf" size={11} />
                      <Icon name="starf" size={11} />
                    </span>
                    {" 4.9 · 2,140 deliveries"}
                  </small>
                </div>
                <div className="flex items-center gap-1.5">
                  <button className="cx-ib b" aria-label="Message"><Icon name="msg" size={19} /></button>
                  <button className="cx-ib b" aria-label="Call"><Icon name="call" size={19} /></button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3">
              <span className="sm text-sm2 mut">Delivery PIN</span>
              <div className="flex items-center gap-1">
                <span style={{ width: "30px", height: "36px", borderRadius: "10px", background: "var(--t-surface)", display: "grid", placeItems: "center", fontWeight: "900", boxShadow: "0 4px 10px rgba(0,0,0,.06)" }}>
                  4
                </span>
                <span style={{ width: "30px", height: "36px", borderRadius: "10px", background: "var(--t-surface)", display: "grid", placeItems: "center", fontWeight: "900", boxShadow: "0 4px 10px rgba(0,0,0,.06)" }}>
                  8
                </span>
                <span style={{ width: "30px", height: "36px", borderRadius: "10px", background: "var(--t-surface)", display: "grid", placeItems: "center", fontWeight: "900", boxShadow: "0 4px 10px rgba(0,0,0,.06)" }}>
                  2
                </span>
                <span style={{ width: "30px", height: "36px", borderRadius: "10px", background: "var(--t-surface)", display: "grid", placeItems: "center", fontWeight: "900", boxShadow: "0 4px 10px rgba(0,0,0,.06)" }}>
                  1
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

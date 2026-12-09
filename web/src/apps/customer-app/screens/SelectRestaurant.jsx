/* Customer app · Select restaurant
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function SelectRestaurant() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap">
          <div className="ps-sb">
            <span>9:41</span>
            <span className="r">
              <Icon name="signal" size={16} />
              <Icon name="wifi" size={16} />
              <Icon name="battery" size={22} />
            </span>
          </div>
          <div className="cx-h">
            <Act as="button" go="/customer-app/location-permission" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Choose a kitchen</div>
          </div>
          <div className="ps-b">
            <div style={{ margin: "0 -16px", position: "relative" }}>
              <div className="map" style={{ height: "230px" }}>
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
                    <circle r="16" style={{ fill: "#7A1420", opacity: ".18" }} />
                    <circle r="8" style={{ fill: "#7A1420" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Flagship</text>
                    </g>
                  </g>
                  <g transform="translate(250,180)">
                    <circle r="11" style={{ fill: "#7A1420", opacity: ".18" }} />
                    <circle r="6" style={{ fill: "#7A1420" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-33.2" y="-12" width="66.4" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Midtown</text>
                    </g>
                  </g>
                  <g transform="translate(330,60)">
                    <circle r="11" style={{ fill: "#7A1420", opacity: ".18" }} />
                    <circle r="6" style={{ fill: "#7A1420" }} stroke="#fff" strokeWidth="2.5" />
                    <g transform="translate(0,-22)">
                      <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                      <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Brooklyn</text>
                    </g>
                  </g>
                </svg>
              </div>
              <div style={{ position: "absolute", left: "16px", right: "16px", bottom: "-24px" }}>
                <div className="cx-search">
                  <Act as="div" go="/customer-app/search" className="box">
                    <Icon name="search" size={18} />
                    <input placeholder="Search area or ZIP" defaultValue="" aria-label="Search" />
                  </Act>
                  <span className="flt"><Icon name="sliders" size={20} /></span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3" style={{ marginTop: "40px" }}>
              <Act as="div" go="/customer-app/home" className="cx-card p" style={{ cursor: "pointer", outline: "2px solid var(--t-pri)" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "72px", height: "72px", borderRadius: "18px" }}>
                    <img src="/img/themes/indian/hero.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b>Masala House Flagship</b>
                      <span className="badge ok">Open</span>
                    </div>
                    <div className="xs text-xs2 mut">1182 Lexington Ave</div>
                    <div className="cx-meta mt-2">
                      <span>
                        <Icon name="starf" size={12} />
                        4.8
                      </span>
                      <span>
                        <Icon name="nav" size={12} />
                        0.8 km
                      </span>
                      <span>
                        <Icon name="clock" size={12} />
                        25 min
                      </span>
                    </div>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/home" className="cx-card p" style={{ cursor: "pointer" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "72px", height: "72px", borderRadius: "18px" }}>
                    <img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b>Masala House Midtown</b>
                      <span className="badge ok">Open</span>
                    </div>
                    <div className="xs text-xs2 mut">330 W 42nd St</div>
                    <div className="cx-meta mt-2">
                      <span>
                        <Icon name="starf" size={12} />
                        4.8
                      </span>
                      <span>
                        <Icon name="nav" size={12} />
                        2.6 km
                      </span>
                      <span>
                        <Icon name="clock" size={12} />
                        30 min
                      </span>
                    </div>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/home" className="cx-card p" style={{ cursor: "pointer" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "72px", height: "72px", borderRadius: "18px" }}>
                    <img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b>Masala House Brooklyn</b>
                      <span className="badge warn">Busy</span>
                    </div>
                    <div className="xs text-xs2 mut">1 Main St, Brooklyn</div>
                    <div className="cx-meta mt-2">
                      <span>
                        <Icon name="starf" size={12} />
                        4.8
                      </span>
                      <span>
                        <Icon name="nav" size={12} />
                        5.1 km
                      </span>
                      <span>
                        <Icon name="clock" size={12} />
                        45 min
                      </span>
                    </div>
                  </div>
                </div>
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

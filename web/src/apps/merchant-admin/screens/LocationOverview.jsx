/* Merchant Admin · Location overview
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function LocationOverview() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Locations</h1>
          <div className="sub">4 locations · 3 open now</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button className="btn">
            <Icon name="bar" size={17} />
            <span>Compare</span>
          </button>
          <Act as="button" overlay={{ kind: "drawer", title: "Add location", body: (
  <>
    <div className="form">
      <div className="field">
        <label>Location name</label>
        <input className="inp" type="text" placeholder="e.g. Mission Bay" defaultValue="" />
      </div>
      <div className="field">
        <label>Address</label>
        <div className="inp-ic">
          <Icon name="pin" size={17} />
          <input className="inp" placeholder="Search address…" defaultValue="" />
        </div>
      </div>
      <div className="alert warn">
        <Icon name="alert" size={18} />
        <div className="f1 flex-1 min-w-0">
          <b>Plan limit</b>
          This will use 5 of 10 locations on Professional.
        </div>
      </div>
    </div>
  </>
), foot: (
  <>
    <Act as="button" toast="Location created" close className="btn primary">
      <Icon name="plus" size={17} />
      <span>Create location</span>
    </Act>
  </>
) }} className="btn primary">
            <Icon name="plus" size={17} />
            <span>Add location</span>
          </Act>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
          <Act as="div" go="/merchant-admin/location-settings" className="card hover">
            <div className="card-b">
              <div className="flex items-center justify-between top items-start">
                <div className="flex items-center gap-3">
                  <span className="sq lg"><Icon name="store" size={22} /></span>
                  <div>
                    <div className="b font-b text-md2">Downtown</div>
                    <div className="sm text-sm2 m text-ink-3">214 Market Street</div>
                  </div>
                </div>
                <span className="badge ok">Open</span>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-4" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Orders today</div>
                  <div className="b font-b lg text-[18px] tnum">42</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Net sales</div>
                  <div className="b font-b lg text-[18px] tnum">$6,840</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Staff on shift</div>
                  <div className="b font-b lg text-[18px]">6</div>
                </div>
              </div>
              <div className="dvd" />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Pickup</span>
                <span className="tag">Dine-in</span>
                <span className="tag">QR</span>
                <span className="ml-auto xs text-xs2 m text-ink-3">Closes 11:00 PM</span>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/location-settings" className="card hover">
            <div className="card-b">
              <div className="flex items-center justify-between top items-start">
                <div className="flex items-center gap-3">
                  <span className="sq lg"><Icon name="store" size={22} /></span>
                  <div>
                    <div className="b font-b text-md2">Riverside</div>
                    <div className="sm text-sm2 m text-ink-3">88 Harbour Walk</div>
                  </div>
                </div>
                <span className="badge ok">Open</span>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-4" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Orders today</div>
                  <div className="b font-b lg text-[18px] tnum">31</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Net sales</div>
                  <div className="b font-b lg text-[18px] tnum">$4,920</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Staff on shift</div>
                  <div className="b font-b lg text-[18px]">4</div>
                </div>
              </div>
              <div className="dvd" />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Pickup</span>
                <span className="tag"><s>Dine-in</s></span>
                <span className="tag">QR</span>
                <span className="ml-auto xs text-xs2 m text-ink-3">Closes 11:00 PM</span>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/location-settings" className="card hover">
            <div className="card-b">
              <div className="flex items-center justify-between top items-start">
                <div className="flex items-center gap-3">
                  <span className="sq lg"><Icon name="store" size={22} /></span>
                  <div>
                    <div className="b font-b text-md2">Airport T2</div>
                    <div className="sm text-sm2 m text-ink-3">Terminal 2, Gate C</div>
                  </div>
                </div>
                <span className="badge warn">Busy</span>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-4" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Orders today</div>
                  <div className="b font-b lg text-[18px] tnum">57</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Net sales</div>
                  <div className="b font-b lg text-[18px] tnum">$8,115</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Staff on shift</div>
                  <div className="b font-b lg text-[18px]">9</div>
                </div>
              </div>
              <div className="dvd" />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Pickup</span>
                <span className="tag">Dine-in</span>
                <span className="tag">QR</span>
                <span className="ml-auto xs text-xs2 m text-ink-3">Closes 11:00 PM</span>
              </div>
            </div>
          </Act>
          <Act as="div" go="/merchant-admin/location-settings" className="card hover">
            <div className="card-b">
              <div className="flex items-center justify-between top items-start">
                <div className="flex items-center gap-3">
                  <span className="sq n lg"><Icon name="store" size={22} /></span>
                  <div>
                    <div className="b font-b text-md2">Uptown Kitchen</div>
                    <div className="sm text-sm2 m text-ink-3">1200 Park Avenue</div>
                  </div>
                </div>
                <span className="badge bad">Closed</span>
              </div>
              <div className="grid gap-4 grid-cols-3 mt-4" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Orders today</div>
                  <div className="b font-b lg text-[18px] tnum">0</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Net sales</div>
                  <div className="b font-b lg text-[18px] tnum">$0</div>
                </div>
                <div>
                  <div className="xs text-xs2 m text-ink-3">Staff on shift</div>
                  <div className="b font-b lg text-[18px]">0</div>
                </div>
              </div>
              <div className="dvd" />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="tag">Delivery</span>
                <span className="tag">Pickup</span>
                <span className="tag">Dine-in</span>
                <span className="tag">QR</span>
                <span className="ml-auto xs text-xs2 m text-ink-3">Opens 11:00 AM</span>
              </div>
            </div>
          </Act>
        </div>
        <div className="card">
          <div className="card-h"><div><h3>Map</h3></div></div>
          <div className="card-b">
            <div className="map" style={{ height: "420px" }}>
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
                  <circle r="16" style={{ fill: "var(--pri)", opacity: ".18" }} />
                  <circle r="8" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Downtown</text>
                  </g>
                </g>
                <g transform="translate(250,190)">
                  <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-40.4" y="-12" width="80.8" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Riverside</text>
                  </g>
                </g>
                <g transform="translate(330,60)">
                  <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-44" y="-12" width="88" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Airport T2</text>
                  </g>
                </g>
                <g transform="translate(80,70)">
                  <circle r="11" style={{ fill: "#9AA4AE", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "#9AA4AE" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Uptown</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

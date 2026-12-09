/* Merchant Admin · Delivery dispatch
   Converted from the HTML design (assets/js/screens/merchant-admin.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function DeliveryDispatch() {
  return (
    <>
      <div className="ph-head">
        <div className="f1 flex-1 min-w-0">
          <h1>Dispatch</h1>
          <div className="sub">Downtown · 6 riders on shift · 4 orders waiting</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Choice as="div" item=":scope>button" className="seg" role="tablist">
            <button role="tab">Auto-assign</button>
            <button className="on" role="tab">Manual</button>
          </Choice>
          <button className="btn">
            <Icon name="truck" size={17} />
            <span>Request external courier</span>
          </button>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card !p-0">
          <div className="card-b">
            <div className="map" style={{ height: "520px" }}>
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
                <polyline points="150,120 230,110 230,70" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity=".9" />
                <polyline points="150,120 230,110 230,70" fill="none" stroke="#fff" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
                <g transform="translate(150,120)">
                  <circle r="16" style={{ fill: "#1D2125", opacity: ".18" }} />
                  <circle r="8" style={{ fill: "#1D2125" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-26" y="-12" width="52" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Store</text>
                  </g>
                </g>
                <g transform="translate(230,70)">
                  <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-40.4" y="-12" width="80.8" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Zara · 4m</text>
                  </g>
                </g>
                <g transform="translate(90,190)">
                  <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-44" y="-12" width="88" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Leo · idle</text>
                  </g>
                </g>
                <g transform="translate(310,150)">
                  <circle r="11" style={{ fill: "#D9573B", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "#D9573B" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>#10488</text>
                  </g>
                </g>
                <g transform="translate(60,60)">
                  <circle r="11" style={{ fill: "#D9573B", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "#D9573B" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>#10486</text>
                  </g>
                </g>
                <g transform="translate(260,220)">
                  <circle r="11" style={{ fill: "#D9573B", opacity: ".18" }} />
                  <circle r="6" style={{ fill: "#D9573B" }} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(0,-22)">
                    <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                    <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>#10490</text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="card">
            <div className="card-h"><div><h3>Unassigned (4)</h3></div></div>
            <div className="card-b">
              <div className="li">
                <span className="sq warn"><Icon name="bag" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">#SR-10492 · Aisha Khan</div>
                  <div className="s">2.4 km · ready in 2 min</div>
                </div>
                <div className="r">
                  <Act as="button" overlay={{ kind: "drawer", title: "Assign rider", body: (
  <>
    <Choice as="div" item=":scope>.opt" className="opts">
      <div className="opt on">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#2E8B57" }}>LP</span>
          <div>
            <div className="b font-b sm text-sm2">Leo Park</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.9</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#C2501A" }}>SO</span>
          <div>
            <div className="b font-b sm text-sm2">Sam Ortiz</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.7</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#B8860B" }}>ZA</span>
          <div>
            <div className="b font-b sm text-sm2">Zara Ali</div>
            <div className="xs text-xs2 m text-ink-3">Returning in 4 min · 1 active</div>
          </div>
        </div>
      </div>
    </Choice>
  </>
), foot: (
  <>
    <Act as="button" toast="Rider assigned · customer notified" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Assign rider</span>
    </Act>
  </>
) }} className="btn sm primary">
                    <span>Assign</span>
                  </Act>
                </div>
              </div>
              <div className="li">
                <span className="sq warn"><Icon name="bag" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">#SR-10488 · Sofia Mendes</div>
                  <div className="s">3.1 km · ready in 6 min</div>
                </div>
                <div className="r">
                  <Act as="button" overlay={{ kind: "drawer", title: "Assign rider", body: (
  <>
    <Choice as="div" item=":scope>.opt" className="opts">
      <div className="opt on">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#2E8B57" }}>LP</span>
          <div>
            <div className="b font-b sm text-sm2">Leo Park</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.9</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#C2501A" }}>SO</span>
          <div>
            <div className="b font-b sm text-sm2">Sam Ortiz</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.7</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#B8860B" }}>ZA</span>
          <div>
            <div className="b font-b sm text-sm2">Zara Ali</div>
            <div className="xs text-xs2 m text-ink-3">Returning in 4 min · 1 active</div>
          </div>
        </div>
      </div>
    </Choice>
  </>
), foot: (
  <>
    <Act as="button" toast="Rider assigned · customer notified" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Assign rider</span>
    </Act>
  </>
) }} className="btn sm primary">
                    <span>Assign</span>
                  </Act>
                </div>
              </div>
              <div className="li">
                <span className="sq warn"><Icon name="bag" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">#SR-10486 · Emma Wilson</div>
                  <div className="s">1.2 km · ready in 0 min</div>
                </div>
                <div className="r">
                  <Act as="button" overlay={{ kind: "drawer", title: "Assign rider", body: (
  <>
    <Choice as="div" item=":scope>.opt" className="opts">
      <div className="opt on">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#2E8B57" }}>LP</span>
          <div>
            <div className="b font-b sm text-sm2">Leo Park</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.9</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#C2501A" }}>SO</span>
          <div>
            <div className="b font-b sm text-sm2">Sam Ortiz</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.7</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#B8860B" }}>ZA</span>
          <div>
            <div className="b font-b sm text-sm2">Zara Ali</div>
            <div className="xs text-xs2 m text-ink-3">Returning in 4 min · 1 active</div>
          </div>
        </div>
      </div>
    </Choice>
  </>
), foot: (
  <>
    <Act as="button" toast="Rider assigned · customer notified" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Assign rider</span>
    </Act>
  </>
) }} className="btn sm primary">
                    <span>Assign</span>
                  </Act>
                </div>
              </div>
              <div className="li">
                <span className="sq warn"><Icon name="bag" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">#SR-10485 · Omar Haddad</div>
                  <div className="s">4.0 km · ready in 12 min</div>
                </div>
                <div className="r">
                  <Act as="button" overlay={{ kind: "drawer", title: "Assign rider", body: (
  <>
    <Choice as="div" item=":scope>.opt" className="opts">
      <div className="opt on">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#2E8B57" }}>LP</span>
          <div>
            <div className="b font-b sm text-sm2">Leo Park</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.9</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#C2501A" }}>SO</span>
          <div>
            <div className="b font-b sm text-sm2">Sam Ortiz</div>
            <div className="xs text-xs2 m text-ink-3">At store · 0 active · ★ 4.7</div>
          </div>
        </div>
      </div>
      <div className="opt">
        <div className="flex items-center gap-2.5">
          <span className="av" style={{ background: "#B8860B" }}>ZA</span>
          <div>
            <div className="b font-b sm text-sm2">Zara Ali</div>
            <div className="xs text-xs2 m text-ink-3">Returning in 4 min · 1 active</div>
          </div>
        </div>
      </div>
    </Choice>
  </>
), foot: (
  <>
    <Act as="button" toast="Rider assigned · customer notified" close className="btn primary">
      <Icon name="check" size={17} />
      <span>Assign rider</span>
    </Act>
  </>
) }} className="btn sm primary">
                    <span>Assign</span>
                  </Act>
                </div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>Riders</h3></div></div>
            <div className="card-b">
              <div className="li">
                <span className="av" style={{ background: "#B8860B" }}>ZA</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Zara Ali</div>
                  <div className="s">On delivery · returns 12 min</div>
                </div>
                <div className="r"><span className="badge warn">Busy</span></div>
              </div>
              <div className="li">
                <span className="av" style={{ background: "#2E8B57" }}>LP</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Leo Park</div>
                  <div className="s">At store</div>
                </div>
                <div className="r"><span className="badge ok">Available</span></div>
              </div>
              <div className="li">
                <span className="av" style={{ background: "#C2501A" }}>SO</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Sam Ortiz</div>
                  <div className="s">At store</div>
                </div>
                <div className="r"><span className="badge ok">Available</span></div>
              </div>
              <div className="li">
                <span className="av" style={{ background: "#2E8B57" }}>IC</span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Ivy Chen</div>
                  <div className="s">Break until 1:30</div>
                </div>
                <div className="r"><span className="badge warn">Paused</span></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-h"><div><h3>External quotes</h3></div></div>
            <div className="card-b">
              <div className="li">
                <span className="sq n"><Icon name="truck" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">Uber Direct</div>
                  <div className="s">$6.40 · 9 min pickup</div>
                </div>
                <div className="r"><button className="btn sm"><span>Book</span></button></div>
              </div>
              <div className="li">
                <span className="sq n"><Icon name="truck" size={18} /></span>
                <div className="f1 flex-1 min-w-0">
                  <div className="t trunc">DoorDash Drive</div>
                  <div className="s">$7.10 · 6 min pickup</div>
                </div>
                <div className="r"><button className="btn sm"><span>Book</span></button></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

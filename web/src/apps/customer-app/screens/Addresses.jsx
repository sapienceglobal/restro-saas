/* Customer app · Addresses
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Addresses() {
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
            <Act as="button" go="/customer-app/home" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Delivery address</div>
          </div>
          <div className="ps-b">
            <div className="cx-search">
              <Act as="div" go="/customer-app/search" className="box">
                <Icon name="search" size={18} />
                <input placeholder="Search for a new address" defaultValue="" aria-label="Search" />
              </Act>
              <span className="flt"><Icon name="sliders" size={20} /></span>
            </div>
            <div className="cx-card">
              <Act as="div" go="/customer-app/home" className="cx-li">
                <span className="cx-t t-blue"><Icon name="target" size={20} /></span>
                <div className="tx2">
                  <b>Use current location</b>
                  <small>Lafayette St, New York</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
            </div>
            <div className="cx-grp">Saved addresses</div>
            <div className="flex flex-col gap-2.5">
              <div className="cx-card p" style={{ outline: "2px solid var(--t-pri)" }}>
                <div className="flex items-center gap-3 top items-start">
                  <span className="cx-t t-orange"><Icon name="home" size={20} /></span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <b>Home</b>
                      <span className="badge pri nd">Default</span>
                    </div>
                    <div className="xs text-xs2 mut mt-1">55 Bleecker St, Apt 4B, New York</div>
                  </div>
                  <Icon name="edit" size={16} />
                </div>
              </div>
              <div className="cx-card p">
                <div className="flex items-center gap-3 top items-start">
                  <span className="cx-t t-blue"><Icon name="brief" size={20} /></span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="flex items-center gap-2"><b>Work</b></div>
                    <div className="xs text-xs2 mut mt-1">500 7th Ave, Floor 12, New York</div>
                  </div>
                  <Icon name="edit" size={16} />
                </div>
              </div>
              <div className="cx-card p">
                <div className="flex items-center gap-3 top items-start">
                  <span className="cx-t t-pink"><Icon name="pin" size={20} /></span>
                  <div className="f1 flex-1 min-w-0">
                    <div className="flex items-center gap-2"><b>Gym</b></div>
                    <div className="xs text-xs2 mut mt-1">2200 Broadway, Queens</div>
                    <div className="xs bad-t b mt-1">Outside delivery area</div>
                  </div>
                  <Icon name="edit" size={16} />
                </div>
              </div>
            </div>
          </div>
          <div className="ap-f">
            <button className="btn primary lg btn-block">
              <Icon name="plus" size={17} />
              <span>Add new address</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

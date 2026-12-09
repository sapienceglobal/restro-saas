/* Customer app · Support
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Support() {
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
            <Act as="button" go="/customer-app/profile" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">{"Help & support"}</div>
          </div>
          <div className="ps-b">
            <div className="cx-prof" style={{ padding: "16px" }}>
              <div className="flex items-center gap-3" style={{ position: "relative", zIndex: "1" }}>
                <Icon name="life" size={30} />
                <div>
                  <b>Hi Aisha, how can we help?</b>
                  <div className="xs text-xs2" style={{ opacity: ".85" }}>Average reply under 2 minutes</div>
                </div>
              </div>
            </div>
            <div className="cx-grp">Recent order</div>
            <div className="cx-card p">
              <div className="flex items-center gap-2.5">
                <div className="pimg" style={{ width: "48px", height: "48px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
                </div>
                <div className="f1 flex-1 min-w-0">
                  <b className="sm text-sm2">#SR-10486 · Nov 16</b>
                  <div className="xs text-xs2 mut">4 items · Delivered</div>
                </div>
              </div>
              <div className="grid gap-4 grid-cols-2 mt-3" style={{ gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <button className="btn primary" style={{ borderRadius: "14px", justifyContent: "flex-start" }}>
                  <Icon name="bag" size={15} />
                  Missing item
                </button>
                <button className="btn" style={{ borderRadius: "14px", justifyContent: "flex-start" }}>
                  <Icon name="swap" size={15} />
                  Wrong item
                </button>
                <button className="btn" style={{ borderRadius: "14px", justifyContent: "flex-start" }}>
                  <Icon name="alert" size={15} />
                  Quality issue
                </button>
                <button className="btn" style={{ borderRadius: "14px", justifyContent: "flex-start" }}>
                  <Icon name="clock" size={15} />
                  Late delivery
                </button>
              </div>
            </div>
            <div className="cx-grp">Help topics</div>
            <div className="cx-qg">
              <a>
                <span className="cx-t t-blue lg"><Icon name="card" size={24} /></span>
                Payments
              </a>
              <a>
                <span className="cx-t t-teal lg"><Icon name="truck" size={24} /></span>
                Delivery
              </a>
              <a>
                <span className="cx-t t-green lg"><Icon name="award" size={24} /></span>
                Rewards
              </a>
              <a>
                <span className="cx-t t-yellow lg"><Icon name="user" size={24} /></span>
                Account
              </a>
            </div>
            <div className="cx-grp">Contact us</div>
            <div className="cx-card">
              <div className="cx-li">
                <span className="cx-t t-green"><Icon name="msg" size={20} /></span>
                <div className="tx2">
                  <b>Chat with us</b>
                  <small>Typically replies in 2 min</small>
                </div>
                <Icon name="chevR" size={16} />
              </div>
              <div className="cx-li">
                <span className="cx-t t-teal"><Icon name="call" size={20} /></span>
                <div className="tx2">
                  <b>Call (212) 555-0148</b>
                  <small>Daily 10 AM – 11 PM</small>
                </div>
                <Icon name="chevR" size={16} />
              </div>
            </div>
          </div>
          <div className="ap-f">
            <Act as="button" toast="Connecting you to support…" className="btn primary lg btn-block">
              <Icon name="msg" size={17} />
              <span>Start a chat</span>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

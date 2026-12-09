/* Customer app · Order history
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OrderHistory() {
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
            <div className="tt">My orders</div>
            <button className="cx-ib" aria-label="Search orders"><Icon name="search" size={19} /></button>
          </div>
          <div className="ps-b">
            <div className="svc-sw">
              <button className="on">Active (1)</button>
              <button>Past orders</button>
            </div>
            <Act as="div" go="/customer-app/live-tracking" className="cx-card p mt-3" style={{ cursor: "pointer", outline: "2px solid var(--t-pri)" }}>
              <div className="flex items-center gap-3">
                <div className="cx-collage">
                  <div className="pimg"><img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" /></div>
                  <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                  <div className="pimg"><img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" /></div>
                  <div className="pimg"><img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" /></div>
                </div>
                <div className="f1 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <b className="sm text-sm2">Masala House</b>
                    <span className="cx-ostat t-blue">On the way</span>
                  </div>
                  <div className="xs text-xs2 mut">#SR-10492 · 4 items · $43.22</div>
                  <div className="prog mt-2"><i style={{ width: "70%" }} /></div>
                  <div className="xs text-xs2 mt-1"><b>Arriving in 6 min</b></div>
                </div>
              </div>
            </Act>
            <div className="cx-grp">Past orders</div>
            <div className="flex flex-col gap-2.5">
              <Act as="div" go="/customer-app/order-details" className="cx-card p" style={{ cursor: "pointer" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                    <img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b className="sm text-sm2 trunc">Hyderabadi Dum Biryani + 1 more</b>
                      <span className="cx-ostat t-green">Delivered</span>
                    </div>
                    <div className="xs text-xs2 mut">Nov 16 · $46.00</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Act as="button" go="/customer-app/reorder" className="btn sm primary">
                        <Icon name="refresh" size={13} />
                        Reorder
                      </Act>
                      <button className="btn sm">
                        <Icon name="star" size={13} />
                        Rate
                      </button>
                    </div>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/order-details" className="cx-card p" style={{ cursor: "pointer" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                    <img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b className="sm text-sm2 trunc">Garlic Naan + 2 more</b>
                      <span className="cx-ostat t-green">Delivered</span>
                    </div>
                    <div className="xs text-xs2 mut">Nov 12 · $16.90</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Act as="button" go="/customer-app/reorder" className="btn sm primary">
                        <Icon name="refresh" size={13} />
                        Reorder
                      </Act>
                      <button className="btn sm">
                        <Icon name="star" size={13} />
                        Rate
                      </button>
                    </div>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/order-details" className="cx-card p" style={{ cursor: "pointer" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                    <img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b className="sm text-sm2 trunc">Punjabi Samosa (2) + 3 more</b>
                      <span className="cx-ostat t-pink">Cancelled</span>
                    </div>
                    <div className="xs text-xs2 mut">Nov 8 · $22.00</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Act as="button" go="/customer-app/reorder" className="btn sm primary">
                        <Icon name="refresh" size={13} />
                        Reorder
                      </Act>
                      <button className="btn sm">
                        <Icon name="star" size={13} />
                        Rate
                      </button>
                    </div>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/order-details" className="cx-card p" style={{ cursor: "pointer" }}>
                <div className="flex items-center gap-3">
                  <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                    <img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" />
                  </div>
                  <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                    <div className="flex items-center justify-between">
                      <b className="sm text-sm2 trunc">Paneer Tikka + 4 more</b>
                      <span className="cx-ostat t-green">Delivered</span>
                    </div>
                    <div className="xs text-xs2 mut">Oct 30 · $38.90</div>
                    <div className="flex items-center gap-2 mt-2">
                      <Act as="button" go="/customer-app/reorder" className="btn sm primary">
                        <Icon name="refresh" size={13} />
                        Reorder
                      </Act>
                      <button className="btn sm">
                        <Icon name="star" size={13} />
                        Rate
                      </button>
                    </div>
                  </div>
                </div>
              </Act>
            </div>
          </div>
          <nav className="ap-tab">
            <Act as="a" go="/customer-app/home">
              <Icon name="home" size={22} />
              Home
            </Act>
            <Act as="a" go="/customer-app/menu-categories">
              <Icon name="book" size={22} />
              Menu
            </Act>
            <Act as="a" go="/customer-app/offers">
              <Icon name="tag" size={22} />
              Offers
            </Act>
            <Act as="a" go="/customer-app/order-history" className="on">
              <Icon name="receipt" size={22} />
              Orders
            </Act>
            <Act as="a" go="/customer-app/profile">
              <Icon name="user" size={22} />
              Account
            </Act>
          </nav>
        </div>
      </div>
    </>
  );
}

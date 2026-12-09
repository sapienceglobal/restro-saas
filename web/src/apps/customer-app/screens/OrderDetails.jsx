/* Customer app · Order details
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OrderDetails() {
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
            <Act as="button" go="/customer-app/order-history" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">#SR-10486</div>
            <button className="cx-ib" aria-label="Receipt"><Icon name="download" size={19} /></button>
          </div>
          <div className="ps-b">
            <div className="cx-card p">
              <div className="flex items-center justify-between">
                <div>
                  <b>Masala House</b>
                  <div className="xs text-xs2 mut">Nov 16 · 7:24 PM</div>
                </div>
                <span className="cx-ostat t-green">Delivered</span>
              </div>
              <div className="mt-3">
                <div className="tl">
                  <div className="tl-i done">
                    <div className="flex items-center justify-between gap-2">
                      <div className="tt">Delivered</div>
                      <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">7:24</div>
                    </div>
                    <div className="td">Left at door · photo attached</div>
                  </div>
                  <div className="tl-i done">
                    <div className="flex items-center justify-between gap-2">
                      <div className="tt">Picked up by Zara</div>
                      <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">7:02</div>
                    </div>
                  </div>
                  <div className="tl-i done">
                    <div className="flex items-center justify-between gap-2">
                      <div className="tt">Order placed</div>
                      <div className="xs text-xs2 m text-ink-3 whitespace-nowrap">6:41</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="cx-sec"><h3>Items</h3></div>
            <div className="cx-card">
              <div className="cx-li">
                <div className="pimg" style={{ width: "48px", height: "48px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>1 × Butter Chicken</b>
                  <small>Regular</small>
                </div>
                <b className="sm text-sm2">$16.95</b>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "48px", height: "48px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>2 × Mango Lassi</b>
                  <small>Regular</small>
                </div>
                <b className="sm text-sm2">$11.00</b>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "48px", height: "48px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>1 × Punjabi Samosa (2)</b>
                  <small>Regular</small>
                </div>
                <b className="sm text-sm2">$6.50</b>
              </div>
            </div>
            <div className="mt-3">
              <div className="cx-card p cx-bill">
                <div className="b font-b mb-2">Bill details</div>
                <div className="sumrow">
                  <span className="mut">Item total</span>
                  <span>$34.45</span>
                </div>
                <div className="sumrow">
                  <span className="mut">Delivery fee</span>
                  <span>$3.99</span>
                </div>
                <div className="sumrow">
                  <span className="mut">{"Taxes & charges"}</span>
                  <span>$3.06</span>
                </div>
                <div className="sumrow">
                  <span className="mut">Rider tip</span>
                  <span>$5.17</span>
                </div>
                <div className="sumrow">
                  <span className="mut">Coupon NAMASTE25</span>
                  <span className="ok-t b font-b">-$3.45</span>
                </div>
                <div className="sumrow tot">
                  <span>To pay</span>
                  <span>$43.22</span>
                </div>
                <div className="alert ok sm text-sm2 mt-3" style={{ padding: "8px 12px" }}>
                  <Icon name="gift" size={15} />
                  <span>
                    {"You save "}
                    <b style={{ display: "inline" }}>$3.45</b>
                    {" on this order"}
                  </span>
                </div>
              </div>
            </div>
            <div className="cx-card p mt-3 text-center">
              <b className="sm text-sm2">How was your order?</b>
              <div className="flex items-center justify-center gap-1 mt-2" style={{ color: "#F5A623" }}>
                <Icon name="star" size={28} />
                <Icon name="star" size={28} />
                <Icon name="star" size={28} />
                <Icon name="star" size={28} />
                <Icon name="star" size={28} />
              </div>
            </div>
          </div>
          <div className="ap-f">
            <div className="flex items-center gap-2">
              <Act as="button" go="/customer-app/support" className="btn lg f1 flex-1 min-w-0">
                <Icon name="life" size={17} />
                <span>Get help</span>
              </Act>
              <Act as="button" go="/customer-app/reorder" className="btn primary lg f1 flex-1 min-w-0">
                <Icon name="refresh" size={17} />
                <span>Reorder</span>
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

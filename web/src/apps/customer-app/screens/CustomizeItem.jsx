/* Customer app · Customize item
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function CustomizeItem() {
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
            <Act as="button" go="/customer-app/product-details" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Customise</div>
          </div>
          <div className="ps-b">
            <div className="cx-card p flex items-center gap-3">
              <div className="pimg" style={{ width: "76px", height: "76px", borderRadius: "18px" }}>
                <img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" />
              </div>
              <div className="f1 flex-1 min-w-0">
                <b>Hyderabadi Dum Biryani</b>
                <div className="xs text-xs2 mut">Aged basmati, saffron and slow-sealed goat, with raita</div>
                <div className="cx-pr mt-1">$18.50</div>
              </div>
            </div>
            <div className="cx-sec"><h3>Portion size</h3></div>
            <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
              <div className="opt text-center" style={{ padding: "10px" }}>
                <b className="sm text-sm2">Regular</b>
                <div className="xs text-xs2 mut">Included</div>
              </div>
              <div className="opt text-center on" style={{ padding: "10px" }}>
                <b className="sm text-sm2">Large</b>
                <div className="xs text-xs2 mut">+$4</div>
              </div>
              <div className="opt text-center" style={{ padding: "10px" }}>
                <b className="sm text-sm2">Family</b>
                <div className="xs text-xs2 mut">+$14</div>
              </div>
            </Choice>
            <div className="cx-sec"><h3>Spice level</h3></div>
            <div className="cx-chips">
              <span className="cx-chip">🌶 Mild</span>
              <span className="cx-chip on">🌶🌶 Medium</span>
              <span className="cx-chip">🌶🌶🌶 Hot</span>
            </div>
            <div className="cx-sec"><h3>Make it a meal</h3></div>
            <div className="cx-card">
              <div className="cx-li">
                <div className="pimg" style={{ width: "46px", height: "46px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Garlic Naan</b>
                  <small>+$3.95</small>
                </div>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "46px", height: "46px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Punjabi Samosa (2)</b>
                  <small>+$6.50</small>
                </div>
                <label className="ck">
                  <input type="checkbox" />
                  <span />
                </label>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "46px", height: "46px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Paneer Tikka</b>
                  <small>+$14.95</small>
                </div>
                <label className="ck">
                  <input type="checkbox" />
                  <span />
                </label>
              </div>
            </div>
            <div className="cx-sec"><h3>Cooking instructions</h3></div>
            <div className="cx-card p">
              <textarea className="ta" rows="2" placeholder="e.g. no onions, extra sauce on the side" />
            </div>
          </div>
          <div className="ap-f">
            <div className="flex items-center gap-3">
              <Qty n={1} />
              <Act as="button" go="/customer-app/cart" toast="Added to cart" className="btn primary lg f1 flex-1 min-w-0">
                <span>Add to cart · $26.45</span>
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

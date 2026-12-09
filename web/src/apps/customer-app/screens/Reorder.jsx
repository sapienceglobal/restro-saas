/* Customer app · Reorder
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Reorder() {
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
            <div className="tt">Reorder</div>
          </div>
          <div className="ps-b">
            <div className="alert warn sm text-sm2">
              <Icon name="alert" size={16} />
              <span>A few things changed since Nov 16</span>
            </div>
            <div className="cx-card mt-3">
              <div className="cx-li">
                <div className="pimg" style={{ width: "56px", height: "56px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Butter Chicken</b>
                  <small className="warn-t b font-b">Now $16.95</small>
                </div>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "56px", height: "56px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Hyderabadi Dum Biryani</b>
                  <small className="ok-t b font-b">Available</small>
                </div>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>
              <div className="cx-li" style={{ opacity: ".5" }}>
                <div className="pimg" style={{ width: "56px", height: "56px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Paneer Tikka</b>
                  <small className="bad-t b font-b">Sold out today</small>
                </div>
                <span className="cx-chip" style={{ height: "30px" }}>Swap</span>
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "56px", height: "56px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Mango Lassi</b>
                  <small className="ok-t b font-b">Available</small>
                </div>
                <label className="ck">
                  <input type="checkbox" defaultChecked />
                  <span />
                </label>
              </div>
            </div>
          </div>
          <div className="ap-f">
            <Act as="button" go="/customer-app/cart" className="btn primary lg btn-block">
              <Icon name="cart" size={17} />
              <span>Add 3 items to cart</span>
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

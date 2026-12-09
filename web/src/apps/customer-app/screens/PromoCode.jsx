/* Customer app · Promo code
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PromoCode() {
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
            <Act as="button" go="/customer-app/cart" className="cx-ib b" aria-label="Back">
              <Icon name="arrowL" size={19} />
            </Act>
            <div className="tt">Cart</div>
          </div>
          <div className="ps-b">
            <div style={{ opacity: ".35" }}>
              <Act as="div" go="/customer-app/product-details" className="ap-row">
                <div className="pimg"><img src="/img/themes/indian/d1.jpg" alt="Butter Chicken" loading="lazy" /></div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd nv" title="Non-vegetarian" />
                    <div className="nm">Butter Chicken</div>
                  </div>
                  <div className="ds">Tandoor-charred chicken in a velvety tomato-fenugreek makhani</div>
                  <div className="cx-meta">
                    <span className="flex items-center gap-1">
                      <span className="spice" title="Spice level 1/3">
                        <i className="on"><Icon name="flame" size={12} /></i>
                        <i><Icon name="flame" size={12} /></i>
                        <i><Icon name="flame" size={12} /></i>
                      </span>
                      <span>Mild</span>
                    </span>
                    <span>
                      <Icon name="clock" size={12} />
                      15 min
                    </span>
                  </div>
                  <div className="flex items-center justify-between" style={{ marginTop: "auto" }}>
                    <span className="pr">$16.95</span>
                    <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                      <Icon name="plus" size={14} />
                      Add
                    </Act>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="ap-row">
                <div className="pimg"><img src="/img/themes/indian/d2.jpg" alt="Hyderabadi Dum Biryani" loading="lazy" /></div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd nv" title="Non-vegetarian" />
                    <div className="nm">Hyderabadi Dum Biryani</div>
                  </div>
                  <div className="ds">Aged basmati, saffron and slow-sealed goat, with raita</div>
                  <div className="cx-meta">
                    <span className="flex items-center gap-1">
                      <span className="spice" title="Spice level 2/3">
                        <i className="on"><Icon name="flame" size={12} /></i>
                        <i className="on"><Icon name="flame" size={12} /></i>
                        <i><Icon name="flame" size={12} /></i>
                      </span>
                      <span>Medium</span>
                    </span>
                    <span>
                      <Icon name="clock" size={12} />
                      15 min
                    </span>
                  </div>
                  <div className="flex items-center justify-between" style={{ marginTop: "auto" }}>
                    <span className="pr">$18.50</span>
                    <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                      <Icon name="plus" size={14} />
                      Add
                    </Act>
                  </div>
                </div>
              </Act>
            </div>
          </div>
          <div className="ps-scrim" />
          <div className="sheet" style={{ background: "var(--t-bg)" }}>
            <div style={{ fontSize: "20px", fontWeight: "900" }}>Apply a coupon</div>
            <div className="ap-input mt-3">
              <span className="sq2"><Icon name="percent" size={20} /></span>
              <input className="inp" style={{ border: "0", background: "none", height: "42px" }} defaultValue="WINTER25" aria-label="Promo code" />
              <button className="btn primary">APPLY</button>
            </div>
            <div className="xs bad-t b mt-2">
              <Icon name="alert" size={12} />
              {" WINTER25 expired on Nov 1"}
            </div>
            <div className="cx-grp">Available for you</div>
            <div className="cx-card">
              <div className="cx-li">
                <span className="cx-t t-orange"><Icon name="percent" size={20} /></span>
                <div className="tx2">
                  <b>NAMASTE25</b>
                  <small>Flat 25% off your first order</small>
                </div>
                <span className="badge ok">Applied</span>
              </div>
              <div className="cx-li">
                <span className="cx-t t-blue"><Icon name="percent" size={20} /></span>
                <div className="tx2">
                  <b>FREEDEL</b>
                  <small>Free delivery over $50</small>
                </div>
                <Act as="button" go="/customer-app/cart" className="btn sm primary"><span>Apply</span></Act>
              </div>
              <div className="cx-li">
                <span className="cx-t t-yellow"><Icon name="percent" size={20} /></span>
                <div className="tx2">
                  <b>GOLD5</b>
                  <small>$5 off for Gold members</small>
                </div>
                <Act as="button" go="/customer-app/cart" className="btn sm primary"><span>Apply</span></Act>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Customer app · Favorites
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Favorites() {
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
            <div className="tt">Favourites</div>
            <Act as="button" go="/customer-app/cart" className="cx-ib" aria-label="Cart">
              <Icon name="cart" size={19} />
              <span className="pill-count">3</span>
            </Act>
          </div>
          <div className="ps-b">
            <div className="cx-chips mb-3">
              <span className="cx-chip on">All</span>
              <span className="cx-chip">Starters</span>
              <span className="cx-chip">Tandoor</span>
              <span className="cx-chip">Curries</span>
              <span className="cx-chip">Biryani</span>
            </div>
            <div className="ap-card2">
              <Act as="div" go="/customer-app/product-details" className="cx-pop" style={{ width: "auto" }}>
                <div className="ph4" style={{ height: "120px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" /></div>
                  <button className="cx-heart"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Butter Chicken</div>
                  <div className="ft" style={{ marginTop: "6px" }}>
                    <span className="cx-pr" style={{ fontSize: "15px" }}>$16.95</span>
                    <button className="cx-plus" style={{ width: "30px", height: "30px" }}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop" style={{ width: "auto" }}>
                <div className="ph4" style={{ height: "120px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" /></div>
                  <button className="cx-heart"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Hyderabadi Dum Biryani</div>
                  <div className="ft" style={{ marginTop: "6px" }}>
                    <span className="cx-pr" style={{ fontSize: "15px" }}>$18.50</span>
                    <button className="cx-plus" style={{ width: "30px", height: "30px" }}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop" style={{ width: "auto" }}>
                <div className="ph4" style={{ height: "120px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" /></div>
                  <button className="cx-heart"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Garlic Naan</div>
                  <div className="ft" style={{ marginTop: "6px" }}>
                    <span className="cx-pr" style={{ fontSize: "15px" }}>$3.95</span>
                    <button className="cx-plus" style={{ width: "30px", height: "30px" }}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop" style={{ width: "auto" }}>
                <div className="ph4" style={{ height: "120px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" /></div>
                  <button className="cx-heart"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Punjabi Samosa (2)</div>
                  <div className="ft" style={{ marginTop: "6px" }}>
                    <span className="cx-pr" style={{ fontSize: "15px" }}>$6.50</span>
                    <button className="cx-plus" style={{ width: "30px", height: "30px" }}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop" style={{ width: "auto" }}>
                <div className="ph4" style={{ height: "120px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" /></div>
                  <button className="cx-heart"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Paneer Tikka</div>
                  <div className="ft" style={{ marginTop: "6px" }}>
                    <span className="cx-pr" style={{ fontSize: "15px" }}>$14.95</span>
                    <button className="cx-plus" style={{ width: "30px", height: "30px" }}><Icon name="plus" size={14} /></button>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop" style={{ width: "auto" }}>
                <div className="ph4" style={{ height: "120px" }}>
                  <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                  <button className="cx-heart"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="nm" style={{ fontSize: "13px" }}>Mango Lassi</div>
                  <div className="ft" style={{ marginTop: "6px" }}>
                    <span className="cx-pr" style={{ fontSize: "15px" }}>$5.50</span>
                    <button className="cx-plus" style={{ width: "30px", height: "30px" }}><Icon name="plus" size={14} /></button>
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

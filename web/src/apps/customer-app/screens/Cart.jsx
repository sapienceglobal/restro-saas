/* Customer app · Cart
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function Cart() {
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
            <div className="tt">Your cart</div>
            <a className="sm text-sm2 b font-b bad-t flex items-center gap-1" style={{ cursor: "pointer" }}>
              <Icon name="trash" size={15} />
              Clear
            </a>
          </div>
          <div className="ps-b">
            <div className="svc-sw">
              <button className="on">
                <Icon name="truck" size={16} />
                Delivery
              </button>
              <button>
                <Icon name="store" size={16} />
                Pickup
              </button>
            </div>
            <div className="cx-card mt-3">
              <Act as="div" go="/customer-app/addresses" className="cx-li">
                <span className="cx-t t-orange"><Icon name="pin" size={20} /></span>
                <div className="tx2">
                  <b>Home · 55 Bleecker St</b>
                  <small><span className="ok-t b font-b">Delivery available · $3.99</span></small>
                </div>
                <span className="cx-chip" style={{ height: "30px" }}>Change</span>
              </Act>
              <Act as="div" go="/customer-app/delivery-pickup-selector" className="cx-li">
                <span className="cx-t t-blue"><Icon name="clock" size={20} /></span>
                <div className="tx2">
                  <b>Arriving in 30–35 min</b>
                  <small>{"Hot & fresh, cooked to order"}</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
            </div>
            <div className="cx-sec"><h3>Your items</h3></div>
            <div className="cx-card">
              <div className="cx-li">
                <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                  <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Butter Chicken</b>
                  <small>Regular · Mild</small>
                  <div className="cx-pr mt-1" style={{ fontSize: "15px" }}>$16.95</div>
                </div>
                <Qty n={1} />
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                  <img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Mango Lassi</b>
                  <small>Regular · Mild</small>
                  <div className="cx-pr mt-1" style={{ fontSize: "15px" }}>$11.00</div>
                </div>
                <Qty n={2} />
              </div>
              <div className="cx-li">
                <div className="pimg" style={{ width: "64px", height: "64px", borderRadius: "16px" }}>
                  <img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Punjabi Samosa (2)</b>
                  <small>Regular · Mild</small>
                  <div className="cx-pr mt-1" style={{ fontSize: "15px" }}>$6.50</div>
                </div>
                <Qty n={1} />
              </div>
            </div>
            <div className="cx-sec"><h3>Complete your meal</h3></div>
            <div className="cx-hs">
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.9
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd veg" title="Vegetarian" />
                    <div className="nm">Mango Lassi</div>
                  </div>
                  <div className="cx-meta">
                    <span>
                      <Icon name="clock" size={12} />
                      15 min
                    </span>
                    <span>
                      <Icon name="flame" size={12} />
                      520 kcal
                    </span>
                  </div>
                  <div className="ft">
                    <span className="cx-pr">$5.50</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d7.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.8
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heart" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd veg" title="Vegetarian" />
                    <div className="nm">Gulab Jamun</div>
                  </div>
                  <div className="cx-meta">
                    <span>
                      <Icon name="clock" size={12} />
                      20 min
                    </span>
                    <span>
                      <Icon name="flame" size={12} />
                      580 kcal
                    </span>
                  </div>
                  <div className="ft">
                    <span className="cx-pr">$6.50</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d8.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.7
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heart" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd veg" title="Vegetarian" />
                    <div className="nm">Dal Makhani</div>
                  </div>
                  <div className="cx-meta">
                    <span>
                      <Icon name="clock" size={12} />
                      25 min
                    </span>
                    <span>
                      <Icon name="flame" size={12} />
                      640 kcal
                    </span>
                  </div>
                  <div className="ft">
                    <span className="cx-pr">$13.95</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
            </div>
            <Act as="div" go="/customer-app/promo-code" className="cx-card mt-3" style={{ cursor: "pointer" }}>
              <Act as="div" go="/customer-app/promo-code" className="cx-li">
                <span className="cx-t t-green"><Icon name="tag" size={20} /></span>
                <div className="tx2">
                  <b>NAMASTE25 applied</b>
                  <small>You save $3.45</small>
                </div>
                <Icon name="chevR" size={16} />
              </Act>
            </Act>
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
                  <span className="mut">Coupon NAMASTE25</span>
                  <span className="ok-t b font-b">-$3.45</span>
                </div>
                <div className="sumrow tot">
                  <span>To pay</span>
                  <span>$38.05</span>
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
          </div>
          <div className="ap-total">
            <div>
              <div className="xs text-xs2" style={{ opacity: ".75" }}>4 items · Total</div>
              <div style={{ fontSize: "24px", fontWeight: "900" }}>$38.05</div>
            </div>
            <span style={{ width: "1px", height: "36px", background: "rgba(255,255,255,.25)" }} />
            <Act as="button" go="/customer-app/checkout" className="btn primary lg f1 flex-1 min-w-0">
              Checkout
              <Icon name="arrowR" size={17} />
            </Act>
          </div>
        </div>
      </div>
    </>
  );
}

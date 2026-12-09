/* Customer app · Product details
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";
import { Qty } from "@/components/ui/interactive";

export default function ProductDetails() {
  return (
    <>
      <div className="tw tw-cx b-pill nav-dark ap-root" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#FDBA74", "--t-bg": "#FFF8F1", "--t-surface": "#FFFFFF", "--t-soft": "#FFEEDD", "--t-ink": "#2B1A10", "--t-ink2": "#5C4033", "--t-muted": "#8D7462", "--t-line": "#F2E0CC", "--t-pri": "#EA580C", "--t-pri-ink": "#FFFFFF", "--t-acc": "#7C3F1D", "--t-acc-ink": "#FFFFFF", "--t-dark": "#3B2314", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
        <div className="ap" style={{ position: "relative" }}>
          <div style={{ position: "relative", height: "310px", flex: "none" }}>
            <div className="pimg" style={{ height: "100%" }}>
              <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
            </div>
            <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg,rgba(0,0,0,.35),transparent 40%)" }} />
            <div style={{ position: "absolute", top: "0", left: "0", right: "0", color: "#fff" }}>
              <div className="ps-sb">
                <span>9:41</span>
                <span className="r">
                  <Icon name="signal" size={16} />
                  <Icon name="wifi" size={16} />
                  <Icon name="battery" size={22} />
                </span>
              </div>
            </div>
            <div style={{ position: "absolute", top: "58px", left: "16px", right: "16px" }} className="flex items-center justify-between">
              <Act as="button" go="/customer-app/menu-categories" className="cx-ib" aria-label="Back">
                <Icon name="arrowL" size={19} />
              </Act>
              <div className="flex items-center gap-2">
                <button className="cx-ib" aria-label="Share"><Icon name="send" size={19} /></button>
                <button className="cx-ib" aria-label="Save"><Icon name="heart" size={19} /></button>
              </div>
            </div>
          </div>
          <div className="ps-b" style={{ paddingTop: "0" }}>
            <div className="cx-sheet">
              <div className="flex items-center justify-between top items-start">
                <div className="f1 flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="vd nv" title="Non-vegetarian" />
                    <span className="badge pri nd">Bestseller</span>
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: "900", letterSpacing: "-.02em", marginTop: "6px" }}>
                    Butter Chicken
                  </div>
                </div>
                <div className="cx-pr" style={{ fontSize: "24px" }}>$16.95</div>
              </div>
              <div className="cx-meta mt-1">
                <span className="flex items-center gap-1" style={{ color: "#E9A21B" }}>
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                  <Icon name="starf" size={12} />
                </span>
                <span>
                  <b style={{ color: "var(--t-ink)" }}>4.9</b>
                  {" (312 reviews)"}
                </span>
              </div>
              <p className="sm text-sm2 mt-3" style={{ color: "var(--t-ink2)", lineHeight: "1.6" }}>
                Tandoor-charred chicken in a velvety tomato-fenugreek makhani. Cooked to order and finished at the pass.
              </p>
              <div className="cx-facts mt-3">
                <div>
                  <Icon name="clock" size={16} />
                  <b>15 min</b>
                  <small>Prep</small>
                </div>
                <div>
                  <Icon name="flame" size={16} />
                  <b>640</b>
                  <small>kcal</small>
                </div>
                <div>
                  <Icon name="users" size={16} />
                  <b>1–2</b>
                  <small>Serves</small>
                </div>
              </div>
              <div className="cx-sec" style={{ marginTop: "18px" }}>
                <h3>Choose a portion</h3>
                <span className="badge bad nd">Required</span>
              </div>
              <Choice as="div" item=":scope>.opt" className="opts grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
                <div className="opt text-center on" style={{ padding: "10px" }}>
                  <b className="sm text-sm2">Regular</b>
                  <div className="xs text-xs2 mut">Included</div>
                </div>
                <div className="opt text-center" style={{ padding: "10px" }}>
                  <b className="sm text-sm2">Large</b>
                  <div className="xs text-xs2 mut">+$4.00</div>
                </div>
                <div className="opt text-center" style={{ padding: "10px" }}>
                  <b className="sm text-sm2">Family</b>
                  <div className="xs text-xs2 mut">+$14.00</div>
                </div>
              </Choice>
              <div className="cx-sec">
                <h3>Add-ons</h3>
                <span className="xs text-xs2 mut">Up to 3</span>
              </div>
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
              <div className="cx-sec"><h3>You may also like</h3></div>
              <div className="cx-hs">
                <Act as="div" go="/customer-app/product-details" className="cx-pop">
                  <div className="ph4">
                    <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                    <span className="cx-rate">
                      <Icon name="starf" size={12} />
                      4.7
                    </span>
                    <button className="cx-heart" aria-label="Save"><Icon name="heart" size={15} /></button>
                  </div>
                  <div className="bd">
                    <div className="flex items-center gap-1.5">
                      <span className="vd veg" title="Vegetarian" />
                      <div className="nm">Mango Lassi</div>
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
                      4.6
                    </span>
                    <button className="cx-heart" aria-label="Save"><Icon name="heartf" size={15} /></button>
                  </div>
                  <div className="bd">
                    <div className="flex items-center gap-1.5">
                      <span className="vd veg" title="Vegetarian" />
                      <div className="nm">Gulab Jamun</div>
                    </div>
                    <div className="cx-meta">
                      <span>
                        <Icon name="clock" size={12} />
                        30 min
                      </span>
                      <span>
                        <Icon name="flame" size={12} />
                        700 kcal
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
                      4.9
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
                        35 min
                      </span>
                      <span>
                        <Icon name="flame" size={12} />
                        760 kcal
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
            </div>
          </div>
          <div className="ap-f">
            <div className="flex items-center gap-3">
              <Qty n={1} className="lg" />
              <Act as="button" go="/customer-app/customize-item" className="btn primary lg f1 flex-1 min-w-0">
                <Icon name="bag" size={17} />
                <span>Add · $16.95</span>
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/* Customer app · Menu categories
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function MenuCategories() {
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
            <div className="ap-logo f1 flex-1 min-w-0">
              <span className="mk2">M</span>
              <span className="w">
                <b>Masala House</b>
                <small>Indian</small>
              </span>
            </div>
            <Act as="button" go="/customer-app/favorites" className="cx-ib" aria-label="Favourites">
              <Icon name="heart" size={19} />
            </Act>
          </div>
          <div className="ps-b">
            <div className="cx-search">
              <Act as="div" go="/customer-app/search" className="box">
                <Icon name="search" size={18} />
                <input placeholder="Search the menu" defaultValue="" aria-label="Search" />
              </Act>
              <span className="flt"><Icon name="sliders" size={20} /></span>
            </div>
            <div className="ap-cats">
              <div className="ci on">
                <span className="pimg allc"><Icon name="utensils" size={30} /></span>
                <b>All</b>
              </div>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" /></div>
                <b>Starters</b>
              </Act>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" /></div>
                <b>Tandoor</b>
              </Act>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" /></div>
                <b>Curries</b>
              </Act>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" /></div>
                <b>Biryani</b>
              </Act>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" /></div>
                <b>Breads</b>
              </Act>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d7.jpg" alt="" loading="lazy" /></div>
                <b>Desserts</b>
              </Act>
              <Act as="div" go="/customer-app/menu-categories" className="ci">
                <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                <b>Drinks</b>
              </Act>
            </div>
            <div className="cx-chips mt-3">
              <span className="cx-chip">
                <Icon name="filter" size={14} />
                Filters
              </span>
              <span className="cx-chip">
                <Icon name="dot" size={14} />
                Veg only
              </span>
              <span className="cx-chip">
                <Icon name="flame" size={14} />
                Spicy
              </span>
              <span className="cx-chip on">
                <Icon name="starf" size={14} />
                Bestsellers
              </span>
              <span className="cx-chip">
                <Icon name="clock" size={14} />
                Under 20 min
              </span>
            </div>
            <div className="flex items-center justify-between" style={{ margin: "18px 0 10px" }}>
              <div>
                <div className="td" style={{ fontSize: "28px", color: "var(--t-pri)" }}>All dishes</div>
                <div className="xs text-xs2 mut">8 items · cooked to order</div>
              </div>
              <span className="cx-chip">
                <Icon name="list" size={14} />
                Sort: Popular
              </span>
            </div>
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
                  <span className="stp" style={{ height: "34px" }}>
                    <button aria-label="Remove"><Icon name="minus" size={14} /></button>
                    <span>1</span>
                    <button aria-label="Add"><Icon name="plus" size={14} /></button>
                  </span>
                </div>
              </div>
            </Act>
            <Act as="div" go="/customer-app/product-details" className="ap-row">
              <div className="pimg"><img src="/img/themes/indian/d3.jpg" alt="Garlic Naan" loading="lazy" /></div>
              <div className="bd">
                <div className="flex items-center gap-1.5">
                  <span className="vd veg" title="Vegetarian" />
                  <div className="nm">Garlic Naan</div>
                </div>
                <div className="ds">Clay-oven flatbread, roasted garlic, cultured butter</div>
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
                  <span className="pr">$3.95</span>
                  <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                    <Icon name="plus" size={14} />
                    Add
                  </Act>
                </div>
              </div>
            </Act>
            <Act as="div" go="/customer-app/product-details" className="ap-row">
              <div className="pimg"><img src="/img/themes/indian/d4.jpg" alt="Punjabi Samosa (2)" loading="lazy" /></div>
              <div className="bd">
                <div className="flex items-center gap-1.5">
                  <span className="vd veg" title="Vegetarian" />
                  <div className="nm">Punjabi Samosa (2)</div>
                </div>
                <div className="ds">{"Flaky pastry, spiced potato & peas, tamarind chutney"}</div>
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
                  <span className="pr">$6.50</span>
                  <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                    <Icon name="plus" size={14} />
                    Add
                  </Act>
                </div>
              </div>
            </Act>
            <Act as="div" go="/customer-app/product-details" className="ap-row">
              <div className="pimg"><img src="/img/themes/indian/d5.jpg" alt="Paneer Tikka" loading="lazy" /></div>
              <div className="bd">
                <div className="flex items-center gap-1.5">
                  <span className="vd veg" title="Vegetarian" />
                  <div className="nm">Paneer Tikka</div>
                </div>
                <div className="ds">Charred cottage cheese, peppers, mint-coriander chutney</div>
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
                  <span className="pr">$14.95</span>
                  <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                    <Icon name="plus" size={14} />
                    Add
                  </Act>
                </div>
              </div>
            </Act>
            <Act as="div" go="/customer-app/product-details" className="ap-row">
              <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="Mango Lassi" loading="lazy" /></div>
              <div className="bd">
                <div className="flex items-center gap-1.5">
                  <span className="vd veg" title="Vegetarian" />
                  <div className="nm">Mango Lassi</div>
                </div>
                <div className="ds">Alphonso mango, churned yogurt, cardamom</div>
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
                  <span className="pr">$5.50</span>
                  <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                    <Icon name="plus" size={14} />
                    Add
                  </Act>
                </div>
              </div>
            </Act>
            <Act as="div" go="/customer-app/product-details" className="ap-row">
              <div className="pimg"><img src="/img/themes/indian/d7.jpg" alt="Gulab Jamun" loading="lazy" /></div>
              <div className="bd">
                <div className="flex items-center gap-1.5">
                  <span className="vd veg" title="Vegetarian" />
                  <div className="nm">Gulab Jamun</div>
                </div>
                <div className="ds">Warm milk dumplings in rose-cardamom syrup</div>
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
                  <span className="pr">$6.50</span>
                  <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                    <Icon name="plus" size={14} />
                    Add
                  </Act>
                </div>
              </div>
            </Act>
            <Act as="div" go="/customer-app/product-details" className="ap-row">
              <div className="pimg"><img src="/img/themes/indian/d8.jpg" alt="Dal Makhani" loading="lazy" /></div>
              <div className="bd">
                <div className="flex items-center gap-1.5">
                  <span className="vd veg" title="Vegetarian" />
                  <div className="nm">Dal Makhani</div>
                </div>
                <div className="ds">{"Black lentils simmered overnight with butter & cream"}</div>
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
                  <span className="pr">$13.95</span>
                  <Act as="button" go="/customer-app/customize-item" className="addp" style={{ height: "34px", padding: "0 14px" }}>
                    <Icon name="plus" size={14} />
                    Add
                  </Act>
                </div>
              </div>
            </Act>
            <div style={{ height: "72px" }} />
          </div>
          <Act as="div" go="/customer-app/cart" className="cx-float">
            <span className="bx"><Icon name="bag" size={20} /></span>
            <div className="f1 flex-1 min-w-0">
              <b style={{ fontSize: "14px" }}>4 items added</b>
              <div className="xs text-xs2" style={{ opacity: ".8" }}>Masala House · Delivery</div>
            </div>
            <b style={{ fontSize: "16px" }}>$34.45</b>
            <Icon name="chevR" size={18} />
          </Act>
          <nav className="ap-tab">
            <Act as="a" go="/customer-app/home">
              <Icon name="home" size={22} />
              Home
            </Act>
            <Act as="a" go="/customer-app/menu-categories" className="on">
              <Icon name="book" size={22} />
              Menu
            </Act>
            <Act as="a" go="/customer-app/offers">
              <Icon name="tag" size={22} />
              Offers
            </Act>
            <Act as="a" go="/customer-app/order-history">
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

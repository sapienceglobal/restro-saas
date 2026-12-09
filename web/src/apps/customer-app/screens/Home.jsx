/* Customer app · Home
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Home() {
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
            <div className="ap-logo f1 flex-1 min-w-0">
              <span className="mk2">M</span>
              <span className="w">
                <b>Masala House</b>
                <small>Indian</small>
              </span>
            </div>
            <Act as="button" go="/customer-app/notifications" className="cx-ib" aria-label="Notifications">
              <Icon name="bell" size={19} />
              <span className="pill-count">2</span>
            </Act>
            <Act as="button" go="/customer-app/cart" className="cx-ib" aria-label="Cart">
              <Icon name="cart" size={19} />
              <span className="pill-count">4</span>
            </Act>
          </div>
          <div className="ps-b">
            <Act as="div" go="/customer-app/addresses" className="ap-addr">
              <span className="pin"><Icon name="pin" size={18} /></span>
              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                <div className="xs b" style={{ letterSpacing: ".08em" }}>DELIVER TO · HOME</div>
                <div className="sm text-sm2 b font-b trunc">55 Bleecker St, New York, NY 10012</div>
              </div>
              <Icon name="chevD" size={18} />
            </Act>
            <div className="cx-greet">
              <div className="hi">Good evening, Aisha 👋</div>
              <h1>
                What would you like
                <br />
                {"to "}
                <em>eat today?</em>
              </h1>
            </div>
            <div className="cx-search">
              <Act as="div" go="/customer-app/search" className="box">
                <Icon name="search" size={18} />
                <input placeholder="Search dishes, drinks…" defaultValue="" aria-label="Search" />
              </Act>
              <span className="flt"><Icon name="sliders" size={20} /></span>
            </div>
            <Act as="div" go="/customer-app/menu-categories" className="ap-ban">
              <div className="pimg"><img src="/img/themes/indian/hero.jpg" alt="" loading="lazy" /></div>
              <div className="tx">
                <div className="scr-t" style={{ fontSize: "24px", color: "#fff" }}>Our signature</div>
                <div className="bt">Butter Chicken</div>
                <div className="xs text-xs2" style={{ opacity: ".85", marginTop: "6px", maxWidth: "190px" }}>
                  Tandoor-charred chicken in a velvety tomato-fenugreek makhani
                </div>
                <a className="ll-btn a sm mt-3">
                  Order now
                  <Icon name="arrowR" size={15} />
                </a>
              </div>
              <div className="dots in">
                <i />
                <i />
                <i className="on" />
              </div>
            </Act>
            <div className="cx-sec">
              <h3>Categories</h3>
              <Act as="a" go="/customer-app/menu-categories">
                View all
                <Icon name="chevR" size={14} />
              </Act>
            </div>
            <div className="ap-cats">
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
            <div className="cx-hs mt-3">
              <Act as="div" go="/customer-app/offers" className="cx-prof" style={{ minWidth: "260px", padding: "16px" }}>
                <div className="xs b" style={{ letterSpacing: ".1em", opacity: ".85", position: "relative", zIndex: "1" }}>
                  <Icon name="gift" size={14} />
                  {" TODAY’S DEAL"}
                </div>
                <div className="td" style={{ fontSize: "26px", marginTop: "6px", position: "relative", zIndex: "1" }}>
                  Flat 25% off your first order
                </div>
                <div className="code-chip mt-3 xs text-xs2" style={{ position: "relative", zIndex: "1" }}>
                  {"NAMASTE25 "}
                  <Icon name="copy" size={13} />
                </div>
              </Act>
              <Act as="div" go="/customer-app/loyalty" className="cx-card p" style={{ minWidth: "200px" }}>
                <div className="xs b pri-c" style={{ letterSpacing: ".1em" }}>
                  <Icon name="award" size={14} />
                  {" REWARDS"}
                </div>
                <div className="sm text-sm2 mt-2">You have</div>
                <div style={{ fontSize: "30px", fontWeight: "900", letterSpacing: "-.02em" }}>
                  {"6,420 "}
                  <span className="sm text-sm2 mut">pts</span>
                </div>
                <div className="prog sm"><i style={{ width: "72%" }} /></div>
                <div className="xs text-xs2 mut mt-1">580 pts to a free dessert</div>
              </Act>
            </div>
            <div className="cx-sec">
              <h3>Popular near you</h3>
              <Act as="a" go="/customer-app/menu-categories">
                See all
                <Icon name="chevR" size={14} />
              </Act>
            </div>
            <div className="cx-hs">
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.9
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd nv" title="Non-vegetarian" />
                    <div className="nm">Butter Chicken</div>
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
                    <span className="cx-pr">$16.95</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.8
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heart" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd nv" title="Non-vegetarian" />
                    <div className="nm">Hyderabadi Dum Biryani</div>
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
                    <span className="cx-pr">$18.50</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.7
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heart" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd veg" title="Vegetarian" />
                    <div className="nm">Garlic Naan</div>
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
                    <span className="cx-pr">$3.95</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="cx-pop">
                <div className="ph4">
                  <div className="pimg"><img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.6
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heartf" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd veg" title="Vegetarian" />
                    <div className="nm">Punjabi Samosa (2)</div>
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
                  <div className="pimg"><img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" /></div>
                  <span className="cx-rate">
                    <Icon name="starf" size={12} />
                    4.9
                  </span>
                  <button className="cx-heart" aria-label="Save"><Icon name="heart" size={15} /></button>
                </div>
                <div className="bd">
                  <div className="flex items-center gap-1.5">
                    <span className="vd veg" title="Vegetarian" />
                    <div className="nm">Paneer Tikka</div>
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
                    <span className="cx-pr">$14.95</span>
                    <Act as="button" go="/customer-app/customize-item" className="cx-plus" aria-label="Add">
                      <Icon name="plus" size={16} />
                    </Act>
                  </div>
                </div>
              </Act>
            </div>
            <div className="cx-sec">
              <h3>Order again</h3>
              <Act as="a" go="/customer-app/order-history">
                History
                <Icon name="chevR" size={14} />
              </Act>
            </div>
            <div className="cx-card">
              <Act as="div" go="/customer-app/reorder" className="cx-li">
                <div className="pimg" style={{ width: "52px", height: "52px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Mango Lassi</b>
                  <small>Last ordered Nov 16 · $5.50</small>
                </div>
                <button className="btn sm primary">
                  <Icon name="refresh" size={13} />
                  Reorder
                </button>
              </Act>
              <Act as="div" go="/customer-app/reorder" className="cx-li">
                <div className="pimg" style={{ width: "52px", height: "52px", borderRadius: "14px" }}>
                  <img src="/img/themes/indian/d7.jpg" alt="" loading="lazy" />
                </div>
                <div className="tx2">
                  <b>Gulab Jamun</b>
                  <small>Last ordered Nov 8 · $6.50</small>
                </div>
                <button className="btn sm primary">
                  <Icon name="refresh" size={13} />
                  Reorder
                </button>
              </Act>
            </div>
            <div className="cx-sec">
              <h3>Signature dishes</h3>
              <Act as="a" go="/customer-app/menu-categories">
                Full menu
                <Icon name="chevR" size={14} />
              </Act>
            </div>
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
                  <span className="stp" style={{ height: "34px" }}>
                    <button aria-label="Remove"><Icon name="minus" size={14} /></button>
                    <span>1</span>
                    <button aria-label="Add"><Icon name="plus" size={14} /></button>
                  </span>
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
            <Act as="div" go="/customer-app/select-restaurant" className="ap-ban mt-4" style={{ minHeight: "150px" }}>
              <div className="pimg"><img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" /></div>
              <div className="tx">
                <div className="scr-t" style={{ fontSize: "22px", color: "#fff" }}>Make it special</div>
                <div className="bt" style={{ fontSize: "24px" }}>Reserve a table</div>
                <a className="ll-btn a sm mt-3">
                  Book now
                  <Icon name="arrowR" size={15} />
                </a>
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
            <Act as="a" go="/customer-app/home" className="on">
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

/* Customer app · Search
   Converted from the HTML design (assets/js/screens/customer-app.js) by scripts/convert-app.mjs. */
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Search() {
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
            <div className="tt">Search</div>
          </div>
          <div className="ps-b">
            <div className="cx-search">
              <Act as="div" go="/customer-app/search" className="box">
                <Icon name="search" size={18} />
                <input placeholder="Search dishes" defaultValue="Hyderabadi" aria-label="Search" />
              </Act>
              <span className="flt"><Icon name="sliders" size={20} /></span>
            </div>
            <div className="cx-grp">Recent searches</div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="cx-chip">
                <Icon name="clock" size={13} />
                paneer
              </span>
              <span className="cx-chip">
                <Icon name="clock" size={13} />
                mango
              </span>
              <span className="cx-chip">
                <Icon name="clock" size={13} />
                gulab
              </span>
              <span className="cx-chip">
                <Icon name="clock" size={13} />
                dal
              </span>
            </div>
            <div className="cx-grp">Results for “Hyderabadi”</div>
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
            <div className="cx-grp">Trending now</div>
            <div className="ap-card2">
              <Act as="div" go="/customer-app/product-details" className="ap-mini" style={{ position: "relative" }}>
                <div className="pimg"><img src="/img/themes/indian/d3.jpg" alt="" loading="lazy" /></div>
                <span className="cx-rate">
                  <Icon name="flame" size={12} />
                  #1
                </span>
                <div className="bd">
                  <div className="xs b trunc">Garlic Naan</div>
                  <div className="xs pri-c b">$3.95</div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="ap-mini" style={{ position: "relative" }}>
                <div className="pimg"><img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" /></div>
                <span className="cx-rate">
                  <Icon name="flame" size={12} />
                  #2
                </span>
                <div className="bd">
                  <div className="xs b trunc">Punjabi Samosa (2)</div>
                  <div className="xs pri-c b">$6.50</div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="ap-mini" style={{ position: "relative" }}>
                <div className="pimg"><img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" /></div>
                <span className="cx-rate">
                  <Icon name="flame" size={12} />
                  #3
                </span>
                <div className="bd">
                  <div className="xs b trunc">Paneer Tikka</div>
                  <div className="xs pri-c b">$14.95</div>
                </div>
              </Act>
              <Act as="div" go="/customer-app/product-details" className="ap-mini" style={{ position: "relative" }}>
                <div className="pimg"><img src="/img/themes/indian/d6.jpg" alt="" loading="lazy" /></div>
                <span className="cx-rate">
                  <Icon name="flame" size={12} />
                  #4
                </span>
                <div className="bd">
                  <div className="xs b trunc">Mango Lassi</div>
                  <div className="xs pri-c b">$5.50</div>
                </div>
              </Act>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

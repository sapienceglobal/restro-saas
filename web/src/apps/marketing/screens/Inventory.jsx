/* Marketing website · Inventory
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Inventory() {
  return (
    <>
      <div style={{ minHeight: "100%" }}>
        <div className="site">
          <header className="nav">
            <div className="site-in">
              <Act as="a" go="/marketing/home" className="flex items-center gap-2.5" style={{ cursor: "pointer", color: "var(--ink)" }}>
                <span className="logo">S</span>
                <span className="b font-b text-md2">
                  {"Sapience "}
                  <span className="m text-ink-3" style={{ fontWeight: "500" }}>RestaurantCloud</span>
                </span>
              </Act>
              <nav className="nav-links">
                <Act as="a" go="/marketing/features-overview">Product</Act>
                <Act as="a" go="/marketing/pricing">Pricing</Act>
                <Act as="a" go="/marketing/theme-gallery">Themes</Act>
                <Act as="a" go="/marketing/case-studies">Customers</Act>
                <Act as="a" go="/marketing/resources-blog">Resources</Act>
                <Act as="a" go="/marketing/help-faq">Help</Act>
              </nav>
              <div className="ml-auto flex items-center gap-2">
                <Link className="btn ghost hide-m" href="/merchant-admin">Sign in</Link>
                <span className="hide-m">
                  <Act as="button" go="/marketing/book-demo" className="btn"><span>Book demo</span></Act>
                </span>
                <Act as="button" go="/onboarding" className="btn primary"><span>Start free trial</span></Act>
                <button className="ibtn nav-m" aria-label="Menu"><Icon name="burger" size={20} /></button>
              </div>
            </div>
          </header>
          <main>
            <section className="sec">
              <div className="site-in">
                <div className="grid gap-4 grid-cols-2 mob:grid-cols-1" style={{ alignItems: "center", gap: "48px" }}>
                  <div>
                    <span className="eyebrow">
                      <Icon name="box" size={14} />
                      {" Inventory"}
                    </span>
                    <h1 className="display hero-t mt-4">Know your food cost before it surprises you.</h1>
                    <p className="lead mt-4">
                      Recipes deduct stock on every sale. Get low-stock alerts, suggested purchase orders and waste tracking across locations.
                    </p>
                    <div className="flex items-center gap-3 mt-6 flex-wrap">
                      <Act as="button" go="/onboarding" className="btn primary lg">
                        <Icon name="arrowR" size={17} />
                        <span>Start free trial</span>
                      </Act>
                      <Act as="button" go="/marketing/book-demo" className="btn lg">
                        <Icon name="cal" size={17} />
                        <span>Book a demo</span>
                      </Act>
                    </div>
                    <div className="flex items-center gap-6 mt-8 flex-wrap">
                      <div>
                        <div className="text-[30px] b font-b">−4.2 pt</div>
                        <div className="sm text-sm2 m text-ink-3">food cost</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">12 hrs</div>
                        <div className="sm text-sm2 m text-ink-3">saved / week</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">186</div>
                        <div className="sm text-sm2 m text-ink-3">ingredients tracked</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="card">
                      <div className="card-h"><div><h3>Ingredients</h3></div></div>
                      <div className="card-b">
                        <div className="hbar">
                          <span className="trunc text-ink-2">Mozzarella</span>
                          <div className="prog sm"><i style={{ width: "38%" }} /></div>
                          <b className="tnum sm text-sm2">4.5 / 12 kg</b>
                        </div>
                        <div className="hbar">
                          <span className="trunc text-ink-2">Salmon</span>
                          <div className="prog sm"><i style={{ width: "26%" }} /></div>
                          <b className="tnum sm text-sm2">2.1 / 8 kg</b>
                        </div>
                        <div className="hbar">
                          <span className="trunc text-ink-2">Arborio rice</span>
                          <div className="prog sm"><i style={{ width: "100%" }} /></div>
                          <b className="tnum sm text-sm2">38 / 25 kg</b>
                        </div>
                        <div className="hbar">
                          <span className="trunc text-ink-2">Avocado</span>
                          <div className="prog sm"><i style={{ width: "23%" }} /></div>
                          <b className="tnum sm text-sm2">14 / 60 pc</b>
                        </div>
                        <div className="hbar">
                          <span className="trunc text-ink-2">Beef patty</span>
                          <div className="prog sm"><i style={{ width: "100%" }} /></div>
                          <b className="tnum sm text-sm2">210 / 180 pc</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <h2 className="display sec-t mt-4">From supplier to plate</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="doc" size={22} /></div>
                      <h3 className="text-md2">{"Recipes & BOM"}</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Per-portion costing with waste factors and sub-recipes.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="pkg" size={22} /></div>
                      <h3 className="text-md2">Purchase orders</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Suggested reorders, partial receiving and supplier history.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="swap" size={22} /></div>
                      <h3 className="text-md2">Transfers</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Move stock between kitchens with approval and tracking.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="grid gap-4 grid-cols-2 mob:grid-cols-1" style={{ alignItems: "center", gap: "48px" }}>
                  <div className="card tint">
                    <div className="card-b p-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Count sheets on tablet</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Waste & spoilage reasons"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Variance reports by location</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Supplier price change alerts</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Margins you can act on</h2>
                    <p className="lead mt-3">Menu engineering shows which dishes are stars and which quietly lose money.</p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Count sheets on tablet</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Waste & spoilage reasons"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Variance reports by location</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Supplier price change alerts</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="site-in">
                <div className="card grad" style={{ borderRadius: "28px" }}>
                  <div className="card-b text-center" style={{ padding: "56px 24px" }}>
                    <h2 className="display sec-t" style={{ color: "#fff" }}>Launch your restaurant online this week.</h2>
                    <p className="lead mt-3" style={{ color: "rgba(255,255,255,.88)" }}>
                      14-day free trial · no card required · set up in under an hour.
                    </p>
                    <div className="flex items-center gap-3 justify-center mt-6 flex-wrap">
                      <Act as="button" go="/onboarding" className="btn lg" style={{ background: "#fff", color: "var(--pri-700)", border: "0" }}>
                        <Icon name="arrowR" size={17} />
                        <span>Start free trial</span>
                      </Act>
                      <Act as="button" go="/marketing/book-demo" className="btn lg" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
                        <span>Book a demo</span>
                      </Act>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
          <footer className="foot">
            <div className="site-in">
              <div className="grid gap-4 c-foot">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="logo">S</span>
                    <b style={{ color: "#fff" }}>Sapience RestaurantCloud</b>
                  </div>
                  <p className="sm text-sm2 mt-3" style={{ maxWidth: "280px" }}>
                    The all-in-one commerce and operations platform for independent restaurants and chains.
                  </p>
                </div>
                <div>
                  <h4>Product</h4>
                  <a>Online ordering</a>
                  <a>Websites</a>
                  <a>POS</a>
                  <a>Kitchen display</a>
                  <a>Delivery</a>
                </div>
                <div>
                  <h4>Company</h4>
                  <a>About</a>
                  <a>Careers</a>
                  <a>Partners</a>
                  <a>Press</a>
                </div>
                <div>
                  <h4>Resources</h4>
                  <a>Blog</a>
                  <a>Help center</a>
                  <a>API docs</a>
                  <a>Status</a>
                </div>
                <div>
                  <h4>Legal</h4>
                  <a>Privacy</a>
                  <a>Terms</a>
                  <a>Security</a>
                  <a>Cookies</a>
                </div>
              </div>
              <hr style={{ borderColor: "#2A3035", margin: "32px 0 16px" }} />
              <div className="flex items-center justify-between sm text-sm2 flex-wrap gap-2">
                <span>© 2026 Sapience Global. All rights reserved.</span>
                <span>English (US) · USD</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

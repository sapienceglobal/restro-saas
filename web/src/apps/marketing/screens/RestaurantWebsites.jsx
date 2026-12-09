/* Marketing website · Restaurant websites
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function RestaurantWebsites() {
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
                      <Icon name="globe" size={14} />
                      {" Restaurant websites"}
                    </span>
                    <h1 className="display hero-t mt-4">A beautiful website that sells — no designer needed.</h1>
                    <p className="lead mt-4">
                      Pick a theme, add your menu and publish to your own domain in minutes. SEO, speed and accessibility handled.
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
                        <div className="text-[30px] b font-b">18</div>
                        <div className="sm text-sm2 m text-ink-3">themes</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">95+</div>
                        <div className="sm text-sm2 m text-ink-3">Lighthouse score</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">1 hr</div>
                        <div className="sm text-sm2 m text-ink-3">to go live</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mock">
                      <div className="mock-bar">
                        <i />
                        <i />
                        <i />
                        <span className="xs text-xs2 m text-ink-3" style={{ margin: "auto" }}>saffronandsage.com</span>
                      </div>
                      <div className="t-tenant" style={{ background: "var(--bg)" }}>
                        <div className="flex items-center gap-2 p-3" style={{ borderBottom: "1px solid var(--line)" }}>
                          <span className="logo" style={{ width: "26px", height: "26px", fontSize: "12px", background: "var(--pri)" }}>
                            S
                          </span>
                          <b className="display sm text-sm2">{"Saffron & Sage"}</b>
                          <span className="ml-auto btn xs primary">Order</span>
                        </div>
                        <div className="grid gap-4 grid-cols-2 p-4" style={{ gridTemplateColumns: "1.2fr 1fr", alignItems: "center" }}>
                          <div>
                            <div className="display" style={{ fontSize: "26px" }}>Slow-cooked comfort.</div>
                            <div className="btn xs primary mt-2">Start order</div>
                          </div>
                          <div className="ph has-img" style={{ height: "120px", fontSize: "60px" }}>
                            <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                          </div>
                        </div>
                        <div className="grid gap-4 grid-cols-4 p-4" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "8px", paddingTop: "0" }}>
                          <div className="ph has-img" style={{ height: "60px", fontSize: "28px" }}>
                            <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                          </div>
                          <div className="ph has-img" style={{ height: "60px", fontSize: "28px" }}>
                            <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                          </div>
                          <div className="ph has-img" style={{ height: "60px", fontSize: "28px" }}>
                            <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                          </div>
                          <div className="ph has-img" style={{ height: "60px", fontSize: "28px" }}>
                            <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                          </div>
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
                  <h2 className="display sec-t mt-4">Everything a restaurant site needs</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="palette" size={22} /></div>
                      <h3 className="text-md2">Theme editor</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Brand colors, fonts and sections — live preview, publish when ready.
                      </p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="globe" size={22} /></div>
                      <h3 className="text-md2">Custom domain</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Connect your domain with automatic SSL, or use a free subdomain.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="search" size={22} /></div>
                      <h3 className="text-md2">Local SEO</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Schema.org menus, Google Business links and fast pages.</p>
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
                          <span>Mobile-first, WCAG 2.2 AA templates</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Menu, gallery, reservations & catering pages"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Multi-language & multi-currency"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Built-in analytics & pixel support"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Your brand, not a marketplace</h2>
                    <p className="lead mt-3">
                      Own the customer relationship and data — every guest who orders becomes yours to re-engage.
                    </p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Mobile-first, WCAG 2.2 AA templates</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Menu, gallery, reservations & catering pages"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Multi-language & multi-currency"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Built-in analytics & pixel support"}</span>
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

/* Marketing website · Resources / blog
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function ResourcesBlog() {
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
                <Act as="a" go="/marketing/resources-blog" className="on">Resources</Act>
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
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">Resources</span>
                  <h2 className="display sec-t mt-4">Guides for modern restaurants</h2>
                </div>
                <div className="flex items-center justify-center mb-6">
                  <Choice as="div" item=":scope>.chip" className="chips">
                    <button className="chip on">All</button>
                    <button className="chip">Guides</button>
                    <button className="chip">Product updates</button>
                    <button className="chip">Marketing</button>
                    <button className="chip">Operations</button>
                    <button className="chip">Webinars</button>
                  </Choice>
                </div>
                <div className="grid gap-4 grid-cols-[minmax(0,2fr)_minmax(0,1fr)] tab:grid-cols-1">
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "300px", borderRadius: "16px 16px 0 0", fontSize: "120px" }}>
                      <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                    </div>
                    <div className="card-b p-5">
                      <div className="sm text-sm2 pri-t b font-b">Guide · 12 min read</div>
                      <h2 className="display mt-2" style={{ fontSize: "28px" }}>The 2027 guide to commission-free online ordering</h2>
                      <p className="m text-ink-3 mt-2">
                        How to move guests from marketplaces to your own channel — without losing volume.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="card hover">
                      <div className="card-b flex items-center gap-3">
                        <div className="ph has-img" style={{ width: "84px", height: "84px", fontSize: "40px" }}>
                          <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                        </div>
                        <div>
                          <div className="xs pri-t b">Product update</div>
                          <div className="b font-b mt-1">Menu engineering reports are here</div>
                          <div className="xs text-xs2 m text-ink-3 mt-1">Nov 2026 · 5 min</div>
                        </div>
                      </div>
                    </div>
                    <div className="card hover">
                      <div className="card-b flex items-center gap-3">
                        <div className="ph has-img" style={{ width: "84px", height: "84px", fontSize: "40px" }}>
                          <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
                        </div>
                        <div>
                          <div className="xs pri-t b">Operations</div>
                          <div className="b font-b mt-1">7 ways to speed up your kitchen with KDS</div>
                          <div className="xs text-xs2 m text-ink-3 mt-1">Nov 2026 · 5 min</div>
                        </div>
                      </div>
                    </div>
                    <div className="card hover">
                      <div className="card-b flex items-center gap-3">
                        <div className="ph has-img" style={{ width: "84px", height: "84px", fontSize: "40px" }}>
                          <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
                        </div>
                        <div>
                          <div className="xs pri-t b">Marketing</div>
                          <div className="b font-b mt-1">Win-back campaigns that actually work</div>
                          <div className="xs text-xs2 m text-ink-3 mt-1">Nov 2026 · 5 min</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card tint mt-6">
                  <div className="card-b p-5 flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <div className="lg text-[18px] b font-b">Get the monthly Restaurant Growth newsletter</div>
                      <div className="m text-ink-3 sm text-sm2">Tips, benchmarks and product news. Unsubscribe anytime.</div>
                    </div>
                    <div className="flex items-center gap-2" style={{ minWidth: "320px" }}>
                      <input className="inp" type="email" placeholder="you@restaurant.com" defaultValue="" />
                      <button className="btn primary"><span>Subscribe</span></button>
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

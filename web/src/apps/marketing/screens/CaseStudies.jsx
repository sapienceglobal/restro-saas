/* Marketing website · Case studies
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function CaseStudies() {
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
                <Act as="a" go="/marketing/case-studies" className="on">Customers</Act>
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
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">Customer stories</span>
                  <h2 className="display sec-t mt-4">Restaurants growing with Sapience</h2>
                </div>
                <div className="card" style={{ borderRadius: "24px", overflow: "hidden" }}>
                  <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                    <div className="ph has-img" style={{ minHeight: "340px", borderRadius: "0", fontSize: "150px" }}>
                      <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
                    </div>
                    <div style={{ padding: "36px" }}>
                      <span className="eyebrow">Multi-location · Ramen</span>
                      <h2 className="display mt-4" style={{ fontSize: "32px" }}>
                        How Tokyo Ramen House cut ticket times 28% across 18 kitchens
                      </h2>
                      <p className="m text-ink-3 mt-3">
                        Moving from paper tickets to KDS and unified online ordering gave the team one view of every order.
                      </p>
                      <div className="grid gap-4 grid-cols-3 mt-6" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
                        <div>
                          <div className="xl text-[22px] b font-b pri-t">−28%</div>
                          <div className="xs text-xs2 m text-ink-3">ticket time</div>
                        </div>
                        <div>
                          <div className="xl text-[22px] b font-b pri-t">+41%</div>
                          <div className="xs text-xs2 m text-ink-3">online orders</div>
                        </div>
                        <div>
                          <div className="xl text-[22px] b font-b pri-t">18</div>
                          <div className="xs text-xs2 m text-ink-3">locations</div>
                        </div>
                      </div>
                      <div className="mt-6">
                        <button className="btn primary">
                          <Icon name="arrowR" size={17} />
                          <span>Read story</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 mt-6">
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "170px", borderRadius: "16px 16px 0 0", fontSize: "70px" }}>
                      <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                    </div>
                    <div className="card-b">
                      <div className="sm text-sm2 m text-ink-3">{"Saffron & Sage"}</div>
                      <div className="b font-b text-md2 mt-1">Saved $4,800/mo in commissions</div>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "170px", borderRadius: "16px 16px 0 0", fontSize: "70px" }}>
                      <img src="/img/themes/italian/d6.jpg" alt="Classic Tiramisu" loading="lazy" />
                    </div>
                    <div className="card-b">
                      <div className="sm text-sm2 m text-ink-3">Urban Bakehouse</div>
                      <div className="b font-b text-md2 mt-1">Launched a white-label app in 3 weeks</div>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "170px", borderRadius: "16px 16px 0 0", fontSize: "70px" }}>
                      <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
                    </div>
                    <div className="card-b">
                      <div className="sm text-sm2 m text-ink-3">Green Bowl Co.</div>
                      <div className="b font-b text-md2 mt-1">From signup to first order in 1 day</div>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "170px", borderRadius: "16px 16px 0 0", fontSize: "70px" }}>
                      <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                    </div>
                    <div className="card-b">
                      <div className="sm text-sm2 m text-ink-3">Bella Napoli</div>
                      <div className="b font-b text-md2 mt-1">QR ordering lifted table spend 18%</div>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "170px", borderRadius: "16px 16px 0 0", fontSize: "70px" }}>
                      <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                    </div>
                    <div className="card-b">
                      <div className="sm text-sm2 m text-ink-3">Burger Republic</div>
                      <div className="b font-b text-md2 mt-1">Inventory cut food cost 4 points</div>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="ph has-img" style={{ height: "170px", borderRadius: "16px 16px 0 0", fontSize: "70px" }}>
                      <img src="/img/themes/sushi/d7.jpg" alt="Iced Matcha Latte" loading="lazy" />
                    </div>
                    <div className="card-b">
                      <div className="sm text-sm2 m text-ink-3">The Daily Grind</div>
                      <div className="b font-b text-md2 mt-1">Loyalty drove 31% more repeat visits</div>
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

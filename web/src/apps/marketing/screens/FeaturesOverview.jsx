/* Marketing website · Features overview
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function FeaturesOverview() {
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
                <Act as="a" go="/marketing/features-overview" className="on">Product</Act>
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
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">Features</span>
                  <h2 className="display sec-t mt-4">Every tool, one subscription</h2>
                  <p className="lead mt-4">
                    Turn on what you need today and unlock more as you grow. All modules share one menu, one customer list and one set of reports.
                  </p>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <h3 className="lg text-[18px] mb-4 mt-6">Sell online</h3>
                <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
                  <Act as="div" go="/marketing/online-ordering" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="bag" size={22} /></div>
                      <b>Online ordering</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/restaurant-websites" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="globe" size={22} /></div>
                      <b>Restaurant websites</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/qr-ordering" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="qr" size={22} /></div>
                      <b>QR ordering</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/pricing" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="phone" size={22} /></div>
                      <b>White-label apps</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                </div>
                <h3 className="lg text-[18px] mb-4 mt-6">Run the floor</h3>
                <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
                  <Act as="div" go="/marketing/pos-solution" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="monitor" size={22} /></div>
                      <b>POS</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/kitchen-display" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="chef" size={22} /></div>
                      <b>Kitchen display</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/pos-solution" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="table" size={22} /></div>
                      <b>{"Tables & reservations"}</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/delivery-management" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="truck" size={22} /></div>
                      <b>Delivery</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                </div>
                <h3 className="lg text-[18px] mb-4 mt-6">{"Grow & control"}</h3>
                <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
                  <Act as="div" go="/marketing/loyalty-crm" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="award" size={22} /></div>
                      <b>{"Loyalty & CRM"}</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/inventory" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="box" size={22} /></div>
                      <b>Inventory</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/multi-location" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="layers" size={22} /></div>
                      <b>Multi-location</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/integrations" className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="plug" size={22} /></div>
                      <b>Integrations</b>
                      <div className="sm text-sm2 pri-t mt-2 flex items-center gap-1">
                        {"Learn more "}
                        <Icon name="arrowR" size={14} />
                      </div>
                    </div>
                  </Act>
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

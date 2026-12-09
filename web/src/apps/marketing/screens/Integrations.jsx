/* Marketing website · Integrations
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Integrations() {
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
                      <Icon name="plug" size={14} />
                      {" Integrations"}
                    </span>
                    <h1 className="display hero-t mt-4">Plays nicely with the tools you already use.</h1>
                    <p className="lead mt-4">
                      Delivery marketplaces, accounting, payments, printers and marketing — plus an open API and signed webhooks.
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
                        <div className="text-[30px] b font-b">60+</div>
                        <div className="sm text-sm2 m text-ink-3">integrations</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">REST</div>
                        <div className="sm text-sm2 m text-ink-3">OpenAPI 3.1</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">99.9%</div>
                        <div className="sm text-sm2 m text-ink-3">webhook delivery</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "12px" }}>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Uber Eats</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">DoorDash</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Stripe</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Adyen</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">QuickBooks</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Xero</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Mailchimp</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Twilio</div>
                      </div>
                      <div className="card text-center" style={{ padding: "20px 8px" }}>
                        <div className="b font-b sm text-sm2">Epson</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <h2 className="display sec-t mt-4">Connect in a click</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="truck" size={22} /></div>
                      <h3 className="text-md2">Marketplaces</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        {"Sync menus and receive Uber Eats & DoorDash orders in one inbox."}
                      </p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="doc" size={22} /></div>
                      <h3 className="text-md2">Accounting</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Daily sales journals to QuickBooks, Xero and more.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="code" size={22} /></div>
                      <h3 className="text-md2">Developer API</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Cursor pagination, idempotency keys and signed webhooks.</p>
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
                          <span>{"OAuth apps & scoped API keys"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Webhook replay & dead-letter queue"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Sandbox environments</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Status page & changelog"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Built for developers too</h2>
                    <p className="lead mt-3">Enterprise plans get full API access, sandbox tenants and SSO.</p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"OAuth apps & scoped API keys"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Webhook replay & dead-letter queue"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Sandbox environments</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Status page & changelog"}</span>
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

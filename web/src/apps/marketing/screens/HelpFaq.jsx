/* Marketing website · Help / FAQ
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function HelpFaq() {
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
                <Act as="a" go="/marketing/help-faq" className="on">Help</Act>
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
                <div className="text-center">
                  <h1 className="display sec-t">How can we help?</h1>
                  <div style={{ maxWidth: "560px", margin: "20px auto 0" }}>
                    <div className="inp-ic">
                      <Icon name="search" size={17} />
                      <input className="inp lg" placeholder="Search help articles…" defaultValue="" />
                    </div>
                  </div>
                  <div className="flex items-center justify-center gap-2 mt-3 sm text-sm2 m text-ink-3 flex-wrap">
                    {"Popular: "}
                    <a>Connect a printer</a>
                    {" · "}
                    <a>Delivery zones</a>
                    {" · "}
                    <a>Custom domain</a>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="sparkle" size={22} /></div>
                      <b>Getting started</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="book" size={22} /></div>
                      <b>{"Menu & catalog"}</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="card" size={22} /></div>
                      <b>{"Payments & payouts"}</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="monitor" size={22} /></div>
                      <b>{"POS & hardware"}</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="chef" size={22} /></div>
                      <b>Kitchen display</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="truck" size={22} /></div>
                      <b>Delivery</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="receipt" size={22} /></div>
                      <b>{"Billing & plans"}</b>
                    </div>
                  </div>
                  <div className="card hover">
                    <div className="card-b">
                      <div className="feat-ic"><Icon name="shield" size={22} /></div>
                      <b>{"Security & privacy"}</b>
                    </div>
                  </div>
                </div>
                <h3 className="lg text-[18px] mt-8 mb-4">Frequently asked questions</h3>
                <details className="card mb-2" open>
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>Is there a setup fee?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>No setup fees on any self-serve plan.</div>
                </details>
                <details className="card mb-2">
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>Which payment providers do you support?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    Stripe, Adyen, Razorpay and more depending on your country — verified per region during onboarding.
                  </div>
                </details>
                <details className="card mb-2">
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>Does the POS work without internet?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    Yes. Orders are queued locally and synced with idempotency keys so nothing is duplicated.
                  </div>
                </details>
                <details className="card mb-2">
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>Can I use my own domain?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    Yes, connect any domain with automatic SSL, or use a free sapience.app subdomain.
                  </div>
                </details>
                <details className="card mb-2">
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>How do I export my data?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    Owners can export menus, orders and customers at any time from Settings → Data.
                  </div>
                </details>
                <div className="card tint mt-6">
                  <div className="card-b p-5 flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <b className="text-md2">Still need help?</b>
                      <div className="sm text-sm2 m text-ink-3">Our team replies in minutes during business hours.</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="btn primary">
                        <Icon name="msg" size={17} />
                        <span>Chat with us</span>
                      </button>
                      <button className="btn">
                        <Icon name="mail" size={17} />
                        <span>Email support</span>
                      </button>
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

/* Marketing website · Contact sales
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function ContactSales() {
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
                <div className="grid gap-4 grid-cols-2 mob:grid-cols-1" style={{ gap: "48px" }}>
                  <div>
                    <span className="eyebrow">Sales</span>
                    <h1 className="display hero-t mt-4" style={{ fontSize: "48px" }}>Let’s talk about your restaurants.</h1>
                    <p className="lead mt-4">
                      Multi-location groups, franchises and enterprise teams — we’ll tailor a plan, migration and rollout for you.
                    </p>
                    <div className="flex flex-col gap-4 mt-8">
                      <div className="flex items-center gap-3">
                        <span className="sq"><Icon name="call" size={18} /></span>
                        <div>
                          <div className="b font-b">Call us</div>
                          <div className="sm text-sm2 m text-ink-3">+1 (800) 555-0199 · Mon–Fri 8–6 PT</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="sq"><Icon name="mail" size={18} /></span>
                        <div>
                          <div className="b font-b">Email</div>
                          <div className="sm text-sm2 m text-ink-3">sales@sapience.io</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="sq"><Icon name="msg" size={18} /></span>
                        <div>
                          <div className="b font-b">Live chat</div>
                          <div className="sm text-sm2 m text-ink-3">Average reply under 2 minutes</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="form">
                        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                          <div className="field">
                            <label>First name</label>
                            <input className="inp" type="text" placeholder="Jane" defaultValue="" />
                          </div>
                          <div className="field">
                            <label>Last name</label>
                            <input className="inp" type="text" placeholder="Doe" defaultValue="" />
                          </div>
                        </div>
                        <div className="field">
                          <label>Work email</label>
                          <input className="inp" type="email" placeholder="jane@restaurant.com" defaultValue="" />
                        </div>
                        <div className="field">
                          <label>Company</label>
                          <input className="inp" type="text" placeholder="Restaurant group name" defaultValue="" />
                        </div>
                        <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
                          <div className="field">
                            <label>Locations</label>
                            <select className="sel">
                              <option>1</option>
                              <option>2–5</option>
                              <option>6–20</option>
                              <option>21–100</option>
                              <option>100+</option>
                            </select>
                          </div>
                          <div className="field">
                            <label>Country</label>
                            <select className="sel">
                              <option>United States</option>
                              <option>United Kingdom</option>
                              <option>India</option>
                              <option>Germany</option>
                              <option>Other</option>
                            </select>
                          </div>
                        </div>
                        <div className="field">
                          <label>How can we help?</label>
                          <textarea className="ta" rows="4" placeholder="Tell us about your current setup…" />
                        </div>
                        <label className="ck">
                          <input type="checkbox" />
                          <span><span className="sm text-sm2 m text-ink-3">Send me product updates (optional)</span></span>
                        </label>
                        <Act as="button" toast="Thanks! A specialist will reply within 1 business day." className="btn primary lg btn-block">
                          <Icon name="send" size={17} />
                          <span>Contact sales</span>
                        </Act>
                        <p className="xs text-xs2 m text-ink-3 text-center">By submitting you agree to our Privacy Policy.</p>
                      </div>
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

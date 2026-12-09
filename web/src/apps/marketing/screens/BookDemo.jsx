/* Marketing website · Book demo
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function BookDemo() {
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
                <div className="text-center mb-6">
                  <span className="eyebrow">Live demo · 30 min</span>
                  <h1 className="display sec-t mt-4">See Sapience in action</h1>
                  <p className="lead mt-2">A product specialist will tailor the demo to your restaurant.</p>
                </div>
                <div className="card" style={{ maxWidth: "980px", margin: "auto" }}>
                  <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1" style={{ gap: "0" }}>
                    <div className="p-5" style={{ borderRight: "1px solid var(--line)" }}>
                      <div className="flex items-center gap-2.5">
                        <span className="av lg" style={{ background: "#B8860B" }}>CW</span>
                        <div>
                          <div className="b font-b">Clara Wood</div>
                          <div className="sm text-sm2 m text-ink-3">Product specialist</div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 mt-4 sm text-sm2 text-ink-2">
                        <span className="flex items-center gap-2">
                          <Icon name="clock" size={16} />
                          30 minutes
                        </span>
                        <span className="flex items-center gap-2">
                          <Icon name="monitor" size={16} />
                          Google Meet / Zoom
                        </span>
                        <span className="flex items-center gap-2">
                          <Icon name="globe" size={16} />
                          Pacific Time (PT)
                        </span>
                      </div>
                    </div>
                    <div className="p-5" style={{ borderRight: "1px solid var(--line)" }}>
                      <div className="flex items-center justify-between mb-3">
                        <b>November 2026</b>
                        <div className="flex items-center gap-1">
                          <button className="btn xs icon ghost"><Icon name="chevL" size={15} /></button>
                          <button className="btn xs icon ghost"><Icon name="chevR" size={15} /></button>
                        </div>
                      </div>
                      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(7,1fr)", gap: "4px", textAlign: "center" }}>
                        <div className="xs m text-ink-3 b">S</div>
                        <div className="xs m text-ink-3 b">M</div>
                        <div className="xs m text-ink-3 b">T</div>
                        <div className="xs m text-ink-3 b">W</div>
                        <div className="xs m text-ink-3 b">T</div>
                        <div className="xs m text-ink-3 b">F</div>
                        <div className="xs m text-ink-3 b">S</div>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>1</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>2</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>3</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>4</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>5</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>6</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>7</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>8</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>9</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>10</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>11</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>12</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>13</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>14</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>15</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>16</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>17</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>18</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>19</button>
                        <button className="btn sm primary" style={{ padding: "0" }}>20</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>21</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>22</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>23</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>24</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>25</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>26</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>27</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>28</button>
                        <button className="btn sm ghost" style={{ padding: "0", opacity: ".35" }}>29</button>
                        <button className="btn sm ghost" style={{ padding: "0" }}>30</button>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="b font-b mb-3">Friday, Nov 20</div>
                      <div className="flex flex-col gap-2">
                        <button className="btn" style={{ justifyContent: "center" }}>9:00 AM</button>
                        <button className="btn" style={{ justifyContent: "center" }}>9:30 AM</button>
                        <button className="btn soft" style={{ justifyContent: "center" }}>11:00 AM</button>
                        <button className="btn" style={{ justifyContent: "center" }}>1:30 PM</button>
                        <button className="btn" style={{ justifyContent: "center" }}>2:00 PM</button>
                        <button className="btn" style={{ justifyContent: "center" }}>4:00 PM</button>
                      </div>
                      <div className="mt-4">
                        <Act as="button" toast="Demo booked · invite sent to your email" className="btn primary btn-block">
                          <Icon name="check" size={17} />
                          <span>Confirm 11:00 AM</span>
                        </Act>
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

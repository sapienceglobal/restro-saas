/* Marketing website · POS solution
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function PosSolution() {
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
                      <Icon name="monitor" size={14} />
                      {" POS"}
                    </span>
                    <h1 className="display hero-t mt-4">A fast, friendly POS that works even offline.</h1>
                    <p className="lead mt-4">
                      Ring up orders in seconds on iPad or Android, split bills, take any payment, and keep selling when the Wi-Fi drops.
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
                        <div className="text-[30px] b font-b">3 taps</div>
                        <div className="sm text-sm2 m text-ink-3">avg. order</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">100%</div>
                        <div className="sm text-sm2 m text-ink-3">offline sales</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">∞</div>
                        <div className="sm text-sm2 m text-ink-3">registers</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mock">
                      <div className="mock-bar">
                        <i />
                        <i />
                        <i />
                        <span className="xs text-xs2 m text-ink-3" style={{ margin: "auto" }}>POS · Register 1</span>
                      </div>
                      <div className="flex items-center" style={{ height: "300px" }}>
                        <div className="f1 flex-1 min-w-0 p-3">
                          <Choice as="div" item=":scope>.chip" className="chips mb-2">
                            <span className="chip on" style={{ height: "26px", fontSize: "11px" }}>Popular</span>
                            <span className="chip" style={{ height: "26px", fontSize: "11px" }}>Mains</span>
                            <span className="chip" style={{ height: "26px", fontSize: "11px" }}>Drinks</span>
                          </Choice>
                          <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
                            <div className="card p-3" style={{ padding: "6px" }}>
                              <div className="ph has-img" style={{ height: "52px", fontSize: "26px" }}>
                                <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                              </div>
                              <div className="xs b mt-1 trunc">Truffle Mushroom Risotto</div>
                            </div>
                            <div className="card p-3" style={{ padding: "6px" }}>
                              <div className="ph has-img" style={{ height: "52px", fontSize: "26px" }}>
                                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                              </div>
                              <div className="xs b mt-1 trunc">Smash Burger Deluxe</div>
                            </div>
                            <div className="card p-3" style={{ padding: "6px" }}>
                              <div className="ph has-img" style={{ height: "52px", fontSize: "26px" }}>
                                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                              </div>
                              <div className="xs b mt-1 trunc">Wood-fired Margherita</div>
                            </div>
                            <div className="card p-3" style={{ padding: "6px" }}>
                              <div className="ph has-img" style={{ height: "52px", fontSize: "26px" }}>
                                <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                              </div>
                              <div className="xs b mt-1 trunc">Butter Chicken Bowl</div>
                            </div>
                            <div className="card p-3" style={{ padding: "6px" }}>
                              <div className="ph has-img" style={{ height: "52px", fontSize: "26px" }}>
                                <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
                              </div>
                              <div className="xs b mt-1 trunc">Salmon Poke Bowl</div>
                            </div>
                            <div className="card p-3" style={{ padding: "6px" }}>
                              <div className="ph has-img" style={{ height: "52px", fontSize: "26px" }}>
                                <img src="/img/themes/sushi/d3.jpg" alt="Spicy Miso Ramen" loading="lazy" />
                              </div>
                              <div className="xs b mt-1 trunc">Spicy Miso Ramen</div>
                            </div>
                          </div>
                        </div>
                        <div style={{ width: "150px", borderLeft: "1px solid var(--line)" }} className="p-3 flex flex-col">
                          <div className="b font-b sm text-sm2">Table 4</div>
                          <div className="flex items-center justify-between xs text-xs2 mt-2">
                            <span className="trunc">Truffle</span>
                            <b>$18.50</b>
                          </div>
                          <div className="flex items-center justify-between xs text-xs2 mt-2">
                            <span className="trunc">Smash</span>
                            <b>$14.00</b>
                          </div>
                          <div className="flex items-center justify-between xs text-xs2 mt-2">
                            <span className="trunc">Wood-fired</span>
                            <b>$13.50</b>
                          </div>
                          <div className="btn xs primary mt-auto" style={{ marginTop: "auto" }}>Charge $46</div>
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
                  <h2 className="display sec-t mt-4">From rush hour to close-out</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="split" size={22} /></div>
                      <h3 className="text-md2">{"Split & merge"}</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">By seat, item or amount — and merge tables in two taps.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="wifiOff" size={22} /></div>
                      <h3 className="text-md2">Offline mode</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Queue orders safely with idempotent sync when back online.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="cash" size={22} /></div>
                      <h3 className="text-md2">Cash management</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Floats, pay-ins, drops and blind counts with variance approval.</p>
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
                          <span>{"Thermal printers, cash drawers & card terminals"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Manager PIN approvals for voids and discounts</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Shift reports emailed automatically</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Role-based access per location</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Connected to everything</h2>
                    <p className="lead mt-3">POS orders flow to the same kitchen, inventory and reports as online orders.</p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Thermal printers, cash drawers & card terminals"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Manager PIN approvals for voids and discounts</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Shift reports emailed automatically</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Role-based access per location</span>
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

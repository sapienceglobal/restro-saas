/* Marketing website · Online ordering
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function OnlineOrdering() {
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
                      <Icon name="bag" size={14} />
                      {" Online ordering"}
                    </span>
                    <h1 className="display hero-t mt-4">Commission-free online ordering, on your own brand.</h1>
                    <p className="lead mt-4">
                      Delivery, pickup and scheduled orders from your website and app — with smart modifiers, upsells and real-time order tracking.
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
                        <div className="text-[30px] b font-b">0%</div>
                        <div className="sm text-sm2 m text-ink-3">commission</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">+23%</div>
                        <div className="sm text-sm2 m text-ink-3">avg. order value</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">2.1s</div>
                        <div className="sm text-sm2 m text-ink-3">checkout load</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-4 justify-center" style={{ alignItems: "flex-end" }}>
                      <div style={{ width: "220px", height: "450.99999999999994px", borderRadius: "34px", background: "#111", padding: "8px", boxShadow: "var(--sh-3)", flex: "none" }}>
                        <div className="t-tenant" style={{ width: "100%", height: "100%", borderRadius: "27px", overflow: "hidden", background: "var(--bg)", padding: "26px 12px 12px" }}>
                          <div className="b font-b sm text-sm2">{"Saffron & Sage"}</div>
                          <div className="xs text-xs2 m text-ink-3 mb-2">Downtown · 25 min</div>
                          <div className="ph has-img" style={{ height: "90px", fontSize: "44px", borderRadius: "14px" }}>
                            <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                          </div>
                          <div className="flex flex-col gap-2 mt-2">
                            <div className="flex items-center gap-2">
                              <div className="ph has-img" style={{ width: "38px", height: "38px", fontSize: "18px", borderRadius: "9px" }}>
                                <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                              </div>
                              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                                <div className="xs b trunc">Truffle Mushroom Risotto</div>
                                <div className="xs text-xs2 m text-ink-3">$18.50</div>
                              </div>
                              <span className="addb" style={{ width: "22px", height: "22px", borderRadius: "7px" }}>
                                <Icon name="plus" size={12} />
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="ph has-img" style={{ width: "38px", height: "38px", fontSize: "18px", borderRadius: "9px" }}>
                                <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                              </div>
                              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                                <div className="xs b trunc">Smash Burger Deluxe</div>
                                <div className="xs text-xs2 m text-ink-3">$14.00</div>
                              </div>
                              <span className="addb" style={{ width: "22px", height: "22px", borderRadius: "7px" }}>
                                <Icon name="plus" size={12} />
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="ph has-img" style={{ width: "38px", height: "38px", fontSize: "18px", borderRadius: "9px" }}>
                                <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                              </div>
                              <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                                <div className="xs b trunc">Wood-fired Margherita</div>
                                <div className="xs text-xs2 m text-ink-3">$13.50</div>
                              </div>
                              <span className="addb" style={{ width: "22px", height: "22px", borderRadius: "7px" }}>
                                <Icon name="plus" size={12} />
                              </span>
                            </div>
                          </div>
                          <div className="xs b mt-3" style={{ background: "var(--pri)", color: "#fff", borderRadius: "10px", padding: "8px 10px" }}>
                            View cart · $42.50
                          </div>
                        </div>
                      </div>
                      <div className="card hide-m" style={{ width: "240px" }}>
                        <div className="card-b">
                          <div className="b font-b">Order #SR-10492</div>
                          <div className="xs text-xs2 m text-ink-3">Delivery · 12:41 PM</div>
                          <div className="mt-3">
                            <div className="steps">
                              <span className="step done">
                                <i><Icon name="check" size={13} /></i>
                                <span className="hide-m" />
                              </span>
                              <span className="step-sep done" />
                              <span className="step done">
                                <i><Icon name="check" size={13} /></i>
                                <span className="hide-m" />
                              </span>
                              <span className="step-sep done" />
                              <span className="step now">
                                <i>3</i>
                                <span className="hide-m" />
                              </span>
                              <span className="step-sep" />
                              <span className="step">
                                <i>4</i>
                                <span className="hide-m" />
                              </span>
                            </div>
                          </div>
                          <div className="sm text-sm2 mt-3">Preparing · ready in 8 min</div>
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
                  <h2 className="display sec-t mt-4">Built to convert hungry visitors</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="sliders" size={22} /></div>
                      <h3 className="text-md2">Modifier groups</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Sizes, add-ons, combos and required choices — priced correctly every time.
                      </p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="clock" size={22} /></div>
                      <h3 className="text-md2">Scheduled orders</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Let guests order ahead with slot capacity so your kitchen never gets swamped.
                      </p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="tag" size={22} /></div>
                      <h3 className="text-md2">{"Upsells & promos"}</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Smart “add a drink” prompts, coupons and free-delivery thresholds.
                      </p>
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
                          <span>Prices re-quoted before payment — no stale carts</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Apple Pay, Google Pay, cards & wallets"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Live tracking with rider location</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Automatic receipts & reorder in one tap"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Real-time from cart to kitchen</h2>
                    <p className="lead mt-3">
                      Orders land in your inbox, KDS and printers instantly — with live status updates to customers.
                    </p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Prices re-quoted before payment — no stale carts</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Apple Pay, Google Pay, cards & wallets"}</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Live tracking with rider location</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>{"Automatic receipts & reorder in one tap"}</span>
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

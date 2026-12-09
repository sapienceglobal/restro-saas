/* Marketing website · Home
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function Home() {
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
                      <Icon name="sparkle" size={14} />
                      {" New: menu engineering reports"}
                    </span>
                    <h1 className="display hero-t mt-4">
                      {"Everything your restaurant needs to sell online "}
                      <span style={{ color: "var(--pri)" }}>and run the floor.</span>
                    </h1>
                    <p className="lead mt-5">
                      Branded ordering website, POS, kitchen display, delivery and loyalty — one subscription, one dashboard, zero commission.
                    </p>
                    <div className="flex items-center gap-3 mt-6 flex-wrap">
                      <Act as="button" go="/onboarding" className="btn primary lg">
                        <Icon name="arrowR" size={17} />
                        <span>Start free trial</span>
                      </Act>
                      <Act as="button" go="/marketing/book-demo" className="btn lg">
                        <Icon name="play" size={17} />
                        <span>Book a demo</span>
                      </Act>
                    </div>
                    <div className="flex items-center gap-4 mt-6 sm text-sm2 m text-ink-3 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <Icon name="check" size={16} />
                        14-day free trial
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Icon name="check" size={16} />
                        No card required
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Icon name="check" size={16} />
                        Cancel anytime
                      </span>
                    </div>
                  </div>
                  <div style={{ position: "relative" }}>
                    <div className="mock">
                      <div className="mock-bar">
                        <i />
                        <i />
                        <i />
                        <span className="xs text-xs2 m text-ink-3" style={{ margin: "auto" }}>app.sapience.io</span>
                      </div>
                      <div className="flex items-center" style={{ height: "330px" }}>
                        <div style={{ width: "120px", borderRight: "1px solid var(--line)", padding: "12px" }} className="flex flex-col gap-1.5 hide-m">
                          <div className="xs text-xs2 font-semibold" style={{ padding: "6px 8px", borderRadius: "7px", background: "var(--pri-50)", color: "var(--pri-700)" }}>
                            Dashboard
                          </div>
                          <div className="xs text-xs2 font-semibold" style={{ padding: "6px 8px", borderRadius: "7px", color: "var(--ink-3)" }}>
                            Orders
                          </div>
                          <div className="xs text-xs2 font-semibold" style={{ padding: "6px 8px", borderRadius: "7px", color: "var(--ink-3)" }}>
                            Menu
                          </div>
                          <div className="xs text-xs2 font-semibold" style={{ padding: "6px 8px", borderRadius: "7px", color: "var(--ink-3)" }}>
                            Customers
                          </div>
                          <div className="xs text-xs2 font-semibold" style={{ padding: "6px 8px", borderRadius: "7px", color: "var(--ink-3)" }}>
                            Reports
                          </div>
                        </div>
                        <div className="f1 flex-1 min-w-0 p-4 flex flex-col gap-3" style={{ minWidth: "0" }}>
                          <div className="grid gap-4 grid-cols-3" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
                            <div className="card p-3">
                              <div className="xs text-xs2 m text-ink-3">Sales</div>
                              <div className="b font-b lg text-[18px]">$19.9k</div>
                            </div>
                            <div className="card p-3">
                              <div className="xs text-xs2 m text-ink-3">Orders</div>
                              <div className="b font-b lg text-[18px]">1,284</div>
                            </div>
                            <div className="card p-3">
                              <div className="xs text-xs2 m text-ink-3">AOV</div>
                              <div className="b font-b lg text-[18px]">$15.48</div>
                            </div>
                          </div>
                          <div className="card p-3">
                            <svg className="chart" viewBox="0 0 640 140" role="img" aria-label="Line chart">
                              <defs>
                                <linearGradient id="gv4i9v" x1="0" x2="0" y1="0" y2="1">
                                  <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".18" }} />
                                  <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                                </linearGradient>
                              </defs>
                              <line x1="38" x2="632" y1="114" y2="114" style={{ stroke: "var(--line)" }} strokeDasharray="" />
                              <text x="30" y="118" textAnchor="end">0</text>
                              <line x1="38" x2="632" y1="88.5" y2="88.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                              <text x="30" y="92.5" textAnchor="end">50</text>
                              <line x1="38" x2="632" y1="63" y2="63" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                              <text x="30" y="67" textAnchor="end">100</text>
                              <line x1="38" x2="632" y1="37.5" y2="37.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                              <text x="30" y="41.5" textAnchor="end">150</text>
                              <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                              <text x="30" y="16" textAnchor="end">200</text>
                              <path d="M38.0,88.5 L38.0,88.5 L77.6,75.2 L117.2,78.8 L156.8,65.0 L196.4,76.8 L236.0,68.6 L275.6,82.4 L315.2,76.8 L354.8,76.8 L394.4,74.2 L434.0,73.2 L473.6,74.7 L513.2,66.1 L552.8,65.6 L592.4,64.0 L632.0,67.1 L632,114 L38,114 Z" fill="url(#gv4i9v)" />
                              <polyline points="38.0,88.5 77.6,75.2 117.2,78.8 156.8,65.0 196.4,76.8 236.0,68.6 275.6,82.4 315.2,76.8 354.8,76.8 394.4,74.2 434.0,73.2 473.6,74.7 513.2,66.1 552.8,65.6 592.4,64.0 632.0,67.1" fill="none" style={{ stroke: "var(--pri)" }} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                              <circle cx="632" cy="67.08000000000001" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div style={{ position: "absolute", right: "-10px", bottom: "-40px" }} className="hide-m">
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
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section style={{ padding: "24px 0 48px" }}>
              <div className="site-in">
                <div className="text-center sm text-sm2 m text-ink-3 mb-4">Trusted by 3,200+ restaurants in 14 countries</div>
                <div className="logo-row">
                  <span>Bella Napoli</span>
                  <span>TOKYO RAMEN</span>
                  <span>green bowl</span>
                  <span>Urban Bakehouse</span>
                  <span>SPICE ROUTE</span>
                  <span>Ocean Catch</span>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">Platform</span>
                  <h2 className="display sec-t mt-4">One platform, every channel</h2>
                  <p className="lead mt-4">
                    Stop juggling tablets and logins. Online, in-store and delivery orders all flow into one kitchen and one set of reports.
                  </p>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <Act as="div" go="/marketing/online-ordering" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="bag" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">Online ordering</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Delivery, pickup and scheduled orders from your website and app — with smart modifiers, upsells and real-time order tracking.
                      </p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/restaurant-websites" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="globe" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">Restaurant websites</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Pick a theme, add your menu and publish to your own domain in minutes.
                      </p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/pos-solution" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="monitor" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">POS</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Ring up orders in seconds on iPad or Android, split bills, take any payment, and keep selling when the Wi-Fi drops.
                      </p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/kitchen-display" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="chef" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">Kitchen display</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Route items to the right station, track ticket times, and bump orders with a tap — expo sees it all.
                      </p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/qr-ordering" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="qr" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">QR table ordering</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Each table gets a signed QR code.</p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/delivery-management" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="truck" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">Delivery management</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Dispatch in-house riders, or book Uber Direct and DoorDash Drive on demand.
                      </p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/inventory" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="box" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">Inventory</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Recipes deduct stock on every sale.</p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/loyalty-crm" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="award" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">{"Loyalty & CRM"}</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Points, tiers and rewards built into your website and app — plus segments and campaigns that bring people back.
                      </p>
                    </div>
                  </Act>
                  <Act as="div" go="/marketing/multi-location" className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="layers" size={22} /></div>
                      <div className="flex items-center justify-between">
                        <h3 className="text-md2">Multi-location</h3>
                        <Icon name="arrowR" size={18} />
                      </div>
                      <p className="sm text-sm2 m text-ink-3 mt-2">
                        Shared menus with local prices and hours, branch-scoped staff access and consolidated reports for owners and franchise groups.
                      </p>
                    </div>
                  </Act>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="text-center">
                    <div className="display" style={{ fontSize: "48px", color: "var(--pri-700)" }}>$0</div>
                    <div className="m text-ink-3 mt-1">commission on direct orders</div>
                  </div>
                  <div className="text-center">
                    <div className="display" style={{ fontSize: "48px", color: "var(--pri-700)" }}>+23%</div>
                    <div className="m text-ink-3 mt-1">higher average order value</div>
                  </div>
                  <div className="text-center">
                    <div className="display" style={{ fontSize: "48px", color: "var(--pri-700)" }}>−28%</div>
                    <div className="m text-ink-3 mt-1">kitchen ticket times</div>
                  </div>
                  <div className="text-center">
                    <div className="display" style={{ fontSize: "48px", color: "var(--pri-700)" }}>99.9%</div>
                    <div className="m text-ink-3 mt-1">uptime target</div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">How it works</span>
                  <h2 className="display sec-t mt-4">Live in an afternoon</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="display" style={{ fontSize: "40px", color: "var(--pri)" }}>01</div>
                      <h3 className="text-md2 mt-2">{"Sign up & pick a plan"}</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Create your account and start a free trial — no card needed.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="display" style={{ fontSize: "40px", color: "var(--pri)" }}>02</div>
                      <h3 className="text-md2 mt-2">{"Add menu & branding"}</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Import your menu, choose a theme and connect payments.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="display" style={{ fontSize: "40px", color: "var(--pri)" }}>03</div>
                      <h3 className="text-md2 mt-2">{"Go live & take orders"}</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Publish your site, print QR codes and open the POS.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <div className="card" style={{ borderRadius: "28px" }}>
                  <div className="grid gap-4 grid-cols-2 mob:grid-cols-1" style={{ alignItems: "center" }}>
                    <div className="ph has-img" style={{ height: "100%", minHeight: "320px", borderRadius: "28px 0 0 28px", fontSize: "140px" }}>
                      <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                    </div>
                    <div className="p-5" style={{ padding: "40px" }}>
                      <div className="display" style={{ fontSize: "28px", lineHeight: "1.3" }}>
                        “We moved 64% of orders to our own site in three months and saved $4,800 a month in commissions.”
                      </div>
                      <div className="flex items-center gap-3 mt-6">
                        <span className="av lg" style={{ background: "#2E8B57" }}>MP</span>
                        <div>
                          <div className="b font-b">Maya Patel</div>
                          <div className="sm text-sm2 m text-ink-3">{"Owner, Saffron & Sage · 4 locations"}</div>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Act as="button" go="/marketing/case-studies" className="btn">
                          <Icon name="arrowR" size={17} />
                          <span>Read the story</span>
                        </Act>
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

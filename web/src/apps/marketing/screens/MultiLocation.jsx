/* Marketing website · Multi-location
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function MultiLocation() {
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
                      <Icon name="layers" size={14} />
                      {" Multi-location"}
                    </span>
                    <h1 className="display hero-t mt-4">One dashboard for every location.</h1>
                    <p className="lead mt-4">
                      Shared menus with local prices and hours, branch-scoped staff access and consolidated reports for owners and franchise groups.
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
                        <div className="text-[30px] b font-b">10+</div>
                        <div className="sm text-sm2 m text-ink-3">locations / tenant</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">1</div>
                        <div className="sm text-sm2 m text-ink-3">menu to manage</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">Live</div>
                        <div className="sm text-sm2 m text-ink-3">cross-site reports</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="card !p-0">
                      <div className="card-b">
                        <div className="map" style={{ height: "300px" }}>
                          <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
                            <rect width="400" height="260" fill="#E8EDE6" />
                            <path d="M0 190 C80 170 120 230 210 205 S330 160 400 175 V260 H0z" fill="#CFE3EE" />
                            <rect x="250" y="20" width="90" height="60" rx="8" fill="#D6E8CF" />
                            <rect x="40" y="40" width="60" height="40" rx="6" fill="#D6E8CF" />
                            <g stroke="#fff" strokeLinecap="round">
                              <path d="M-10 120 H410" strokeWidth="10" />
                              <path d="M150 -10 V270" strokeWidth="10" />
                              <path d="M-10 60 L410 100" strokeWidth="6" />
                              <path d="M300 -10 L260 270" strokeWidth="6" />
                              <path d="M60 -10 L90 270" strokeWidth="4" />
                              <path d="M-10 160 H230" strokeWidth="4" />
                              <path d="M200 20 H380" strokeWidth="4" />
                            </g>
                            <g stroke="#F3D98B" strokeLinecap="round"><path d="M-10 120 H410" strokeWidth="3" /></g>
                            <g transform="translate(150,120)">
                              <circle r="16" style={{ fill: "var(--pri)", opacity: ".18" }} />
                              <circle r="8" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                              <g transform="translate(0,-22)">
                                <rect x="-36.8" y="-12" width="73.6" height="22" rx="11" fill="#1D2125" />
                                <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Downtown</text>
                              </g>
                            </g>
                            <g transform="translate(250,190)">
                              <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                              <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                              <g transform="translate(0,-22)">
                                <rect x="-40.4" y="-12" width="80.8" height="22" rx="11" fill="#1D2125" />
                                <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Riverside</text>
                              </g>
                            </g>
                            <g transform="translate(330,60)">
                              <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                              <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                              <g transform="translate(0,-22)">
                                <rect x="-33.2" y="-12" width="66.4" height="22" rx="11" fill="#1D2125" />
                                <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Airport</text>
                              </g>
                            </g>
                            <g transform="translate(80,70)">
                              <circle r="11" style={{ fill: "var(--pri)", opacity: ".18" }} />
                              <circle r="6" style={{ fill: "var(--pri)" }} stroke="#fff" strokeWidth="2.5" />
                              <g transform="translate(0,-22)">
                                <rect x="-29.6" y="-12" width="59.2" height="22" rx="11" fill="#1D2125" />
                                <text y="3" textAnchor="middle" style={{ font: "600 11px var(--font)", fill: "#fff" }}>Uptown</text>
                              </g>
                            </g>
                          </svg>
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
                  <h2 className="display sec-t mt-4">Centralized control, local flexibility</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="book" size={22} /></div>
                      <h3 className="text-md2">Shared catalog</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Edit once, override price or availability per branch.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="shield" size={22} /></div>
                      <h3 className="text-md2">Branch roles</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Managers only see and change their own location.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="bar" size={22} /></div>
                      <h3 className="text-md2">Consolidated reports</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Compare sites side by side or roll up the group.</p>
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
                          <span>Stock transfers between kitchens</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Per-location delivery zones</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Franchise royalty reporting (P2)</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Location switcher everywhere</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Grow from one to many</h2>
                    <p className="lead mt-3">Add a location in minutes — copy menus, hours and settings from an existing branch.</p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Stock transfers between kitchens</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Per-location delivery zones</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Franchise royalty reporting (P2)</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Location switcher everywhere</span>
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

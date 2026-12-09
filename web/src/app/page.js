"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { platformAPI } from "@/lib/api";
import { getThemeCategory, getThemeFontLabel, isDarkTheme, THEMES } from "@/lib/themes";

const THEME_FILTERS = [
  ["all", `All ${THEMES.length}`],
  ["casual", "Casual dining"],
  ["fine", "Fine dining"],
  ["quick", "Quick service"],
  ["cafe", "Café & bakery"],
  ["grill", "Bar & grill"],
  ["dark", "Dark themes"],
];

const PLATFORM_CAPABILITIES = [
  ["bag", "Online ordering", "Delivery, pickup, scheduled & dine-in QR orders with smart modifiers, upsells and real-time order tracking."],
  ["globe", "Custom domain websites", "Pick from 30 designer themes, customize colors & fonts, and publish on your own domain with automated SSL."],
  ["monitor", "Cloud POS register", "Counter & table ordering, staff 4-digit PIN lock, split payments, and automatic cash drawer reconciliation."],
  ["chef", "Kitchen display (KDS)", "Real-time Socket.io kitchen ticket routing by station with prep timers, bump & recall controls."],
  ["qr", "Dine-in QR ordering", "Each floor table gets a dedicated QR ordering link feeding directly into POS and kitchen screens."],
  ["truck", "Delivery & logistics", "Configurable delivery radius, dynamic fees, minimum order enforcement and dispatch status updates."],
  ["box", "Inventory & suppliers", "Track kitchen stock quantities, low-stock alerts, vendor contacts and wastage logs per restaurant."],
  ["award", "Loyalty, CRM & promos", "Customer 360° profiles, points wallet, friend referral coupons and targeted promotional offers."],
  ["layers", "Control plane isolation", "Every client restaurant runs in its own isolated MongoDB database with role-verified JWT & 2FA security."],
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    subtitle: "Launch your branded ordering site",
    monthly: 39,
    yearly: 31,
    features: [
      "Isolated tenant MongoDB database",
      "30 customizable storefront themes",
      "Online delivery, pickup & Stripe checkout",
      "Live Menu & Merchant Order Inbox",
      "Promo coupons & support inbox",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    subtitle: "Run front & back of house together",
    popular: true,
    monthly: 79,
    yearly: 63,
    features: [
      "Everything in Starter",
      "Cloud POS Register & Table Floor Plan",
      "Real-time Socket.io Kitchen Display (KDS)",
      "Custom Domain + Automated SSL routing",
      "Table Reservations, Catering, Loyalty & CRM",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "Full omnichannel brand + mobile apps",
    monthly: 199,
    yearly: 159,
    features: [
      "Everything in Growth",
      "White-label Flutter Customer App (Android/iOS)",
      "Unified Sapience Merchant Mobile App access",
      "Dedicated Control Plane entitlements & audit logs",
      "Priority onboarding & SLA support",
    ],
  },
];

const FAQS = [
  [
    "How fast can a new restaurant client go live?",
    "Under 60 seconds via the Self-Serve Launch Wizard. Entering the restaurant name, owner credentials, theme, and plan provisions an isolated tenant database, starter menu, promo code, floor tables, and KDS stations automatically.",
  ],
  [
    "Do client restaurants share data or mix orders?",
    "Never. Each restaurant tenant gets its own isolated MongoDB database (sapience_tenant_<slug>) resolved cleanly by subdomain, custom domain, or tenant header — with strict role-verified JWT & 2FA.",
  ],
  [
    "Do you charge any commission on direct online orders?",
    "Zero commission. Clients pay a flat monthly SaaS subscription ($39 / $79 / $199) and keep 100% of direct storefront orders minus standard Stripe card processing.",
  ],
  [
    "Can a restaurant change themes or connect a custom domain later?",
    "Yes — inside Merchant Admin, owners can switch between all 30 themes, change brand colors/headlines, or verify a custom CNAME domain anytime with instant storefront updates.",
  ],
];

export default function HomePage() {
  const [liveTenants, setLiveTenants] = useState([]);
  const [loadingTenants, setLoadingTenants] = useState(true);
  const [themeFilter, setThemeFilter] = useState("all");
  const [themeQuery, setThemeQuery] = useState("");
  const [billingCycle, setBillingCycle] = useState("yearly");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    platformAPI
      .getPublicDirectory()
      .then((res) => setLiveTenants(res.data || []))
      .catch(() => {})
      .finally(() => setLoadingTenants(false));
  }, []);

  const filteredThemes = useMemo(() => {
    const q = themeQuery.trim().toLowerCase();
    return THEMES.filter((t) => {
      if (themeFilter === "dark" && !isDarkTheme(t)) return false;
      if (themeFilter !== "all" && themeFilter !== "dark" && getThemeCategory(t) !== themeFilter) {
        return false;
      }
      if (q) {
        const hay = `${t.name} ${t.cuisine} ${t.id} ${t.tagline || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [themeFilter, themeQuery]);

  return (
    <div className="vp-page">
      <div className="site">
        {/* Sticky Glass Navigation Header */}
        <header className="nav">
          <div className="site-in">
            <Link href="/" className="flex items-center gap-2.5 shrink-0" style={{ color: "var(--ink)", whiteSpace: "nowrap" }}>
              <span className="logo">S</span>
              <span className="b font-b text-md2">
                Sapience <span className="m text-ink-3" style={{ fontWeight: 500 }}>RestaurantCloud</span>
              </span>
            </Link>

            <nav className="nav-links" aria-label="Primary navigation" style={{ whiteSpace: "nowrap" }}>
              <a href="#platform" style={{ whiteSpace: "nowrap" }}>Platform</a>
              <a href="#live-stores" style={{ whiteSpace: "nowrap" }}>Live Stores</a>
              <a href="#themes" style={{ whiteSpace: "nowrap" }}>30 Themes</a>
              <a href="#pricing" style={{ whiteSpace: "nowrap" }}>Pricing</a>
              <a href="#faq" style={{ whiteSpace: "nowrap" }}>FAQ</a>
            </nav>

            <div className="ml-auto flex items-center gap-2 shrink-0">
              <Link href="/merchant-login" className="btn ghost hide-m">Merchant Sign In</Link>
              <Link href="/pos/pos-login" className="btn sm hide-m">
                <Icon name="monitor" size={14} /> POS
              </Link>
              <Link href="/kds/kds-station-queue" className="btn sm hide-m">
                <Icon name="flame" size={14} /> KDS
              </Link>
              <Link href="/super-admin-login" className="btn sm hide-m">
                <Icon name="shield" size={14} /> Super Admin
              </Link>
              <Link href="/launch" className="btn primary">
                <Icon name="sparkle" size={15} /> Launch Store
              </Link>
              <button
                type="button"
                className="ibtn nav-m"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <Icon name={mobileMenuOpen ? "x" : "burger"} size={20} />
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="site-in py-3 flex flex-wrap gap-2" style={{ borderTop: "1px solid var(--line)" }}>
              <a href="#live-stores" className="btn sm" onClick={() => setMobileMenuOpen(false)}>Live Stores</a>
              <a href="#themes" className="btn sm" onClick={() => setMobileMenuOpen(false)}>30 Themes</a>
              <a href="#pricing" className="btn sm" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
              <Link href="/merchant-login" className="btn sm">Merchant Sign In</Link>
              <Link href="/pos/pos-login" className="btn sm">POS</Link>
              <Link href="/kds/kds-station-queue" className="btn sm">KDS</Link>
              <Link href="/super-admin-login" className="btn sm">Super Admin</Link>
            </div>
          )}
        </header>

        <main>
          {/* Editorial Hero Showcase */}
          <section className="sec">
            <div className="site-in">
              <div className="grid grid-cols-2 mob:grid-cols-1 items-center" style={{ gap: "48px" }}>
                <div>
                  <span className="eyebrow">
                    <Icon name="sparkle" size={14} />
                    Zero-Commission Multi-Tenant Restaurant Cloud
                  </span>
                  <h1 className="display hero-t mt-4">
                    Everything your restaurant needs to sell online{" "}
                    <span style={{ color: "var(--pri)" }}>and run the floor.</span>
                  </h1>
                  <p className="lead mt-5">
                    30 designer storefront themes, Cloud POS, real-time Kitchen Display, dine-in QR ordering, CRM &amp; white-label mobile apps — provisioned in 60 seconds with an isolated MongoDB database per restaurant.
                  </p>
                  <div className="flex items-center gap-3 mt-6 flex-wrap">
                    <Link href="/launch" className="btn primary lg">
                      <Icon name="sparkle" size={17} />
                      <span>Launch Your Restaurant</span>
                    </Link>
                    <a href="#themes" className="btn lg">
                      <Icon name="palette" size={17} />
                      <span>Browse 30 Themes</span>
                    </a>
                    <Link href="/merchant-login" className="btn ghost lg">
                      <span>Merchant Sign In</span>
                      <Icon name="arrowR" size={16} />
                    </Link>
                  </div>
                  <div className="flex items-center gap-5 mt-6 text-sm2 text-ink-3 flex-wrap">
                    <span className="flex items-center gap-1.5">
                      <Icon name="check" size={16} /> Isolated DB per tenant
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="check" size={16} /> Custom domain &amp; SSL ready
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="check" size={16} /> Zero order commission
                    </span>
                  </div>
                </div>

                {/* Dual-Device Dashboard + Storefront Showcase */}
                <div style={{ position: "relative", paddingBottom: "28px" }}>
                  <div className="mock">
                    <div className="mock-bar">
                      <i /><i /><i />
                      <span className="text-xs2 text-ink-3" style={{ margin: "auto" }}>merchant.sapienceresto.com</span>
                    </div>
                    <div className="flex items-center" style={{ height: "330px" }}>
                      <div style={{ width: "128px", borderRight: "1px solid var(--line)", padding: "12px" }} className="flex flex-col gap-1.5 hide-m">
                        {["Dashboard", "Order Inbox", "Live Menu", "30 Themes", "POS & KDS", "Domain SSL"].map((item, idx) => (
                          <div
                            key={item}
                            className="text-xs2 font-semibold"
                            style={{
                              padding: "6px 8px",
                              borderRadius: "7px",
                              background: idx === 0 ? "var(--pri-50)" : "transparent",
                              color: idx === 0 ? "var(--pri-700)" : "var(--ink-3)",
                            }}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                      <div className="flex-1 min-w-0 p-4 flex flex-col gap-3">
                        <div className="grid grid-cols-3" style={{ gap: "8px" }}>
                          <div className="card p-3">
                            <div className="text-xs2 text-ink-3">Direct Sales</div>
                            <div className="font-b text-[18px]">$19.9k</div>
                          </div>
                          <div className="card p-3">
                            <div className="text-xs2 text-ink-3">Orders</div>
                            <div className="font-b text-[18px]">1,284</div>
                          </div>
                          <div className="card p-3">
                            <div className="text-xs2 text-ink-3">Avg Ticket</div>
                            <div className="font-b text-[18px]">$15.48</div>
                          </div>
                        </div>
                        <div className="card p-3">
                          <svg className="chart" viewBox="0 0 640 140" role="img" aria-label="Revenue trend chart">
                            <defs>
                              <linearGradient id="hubChartGrad" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0" style={{ stopColor: "var(--pri)", stopOpacity: ".20" }} />
                                <stop offset="1" style={{ stopColor: "var(--pri)", stopOpacity: "0" }} />
                              </linearGradient>
                            </defs>
                            <line x1="38" x2="632" y1="114" y2="114" style={{ stroke: "var(--line)" }} />
                            <text x="30" y="118" textAnchor="end">0</text>
                            <line x1="38" x2="632" y1="88.5" y2="88.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                            <text x="30" y="92.5" textAnchor="end">50</text>
                            <line x1="38" x2="632" y1="63" y2="63" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                            <text x="30" y="67" textAnchor="end">100</text>
                            <line x1="38" x2="632" y1="37.5" y2="37.5" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                            <text x="30" y="41.5" textAnchor="end">150</text>
                            <line x1="38" x2="632" y1="12" y2="12" style={{ stroke: "var(--line)" }} strokeDasharray="3 4" />
                            <text x="30" y="16" textAnchor="end">200</text>
                            <path
                              d="M38.0,88.5 L77.6,75.2 L117.2,78.8 L156.8,65.0 L196.4,76.8 L236.0,68.6 L275.6,82.4 L315.2,76.8 L354.8,76.8 L394.4,74.2 L434.0,73.2 L473.6,74.7 L513.2,66.1 L552.8,65.6 L592.4,64.0 L632.0,42.0 L632,114 L38,114 Z"
                              fill="url(#hubChartGrad)"
                            />
                            <polyline
                              points="38.0,88.5 77.6,75.2 117.2,78.8 156.8,65.0 196.4,76.8 236.0,68.6 275.6,82.4 315.2,76.8 354.8,76.8 394.4,74.2 434.0,73.2 473.6,74.7 513.2,66.1 552.8,65.6 592.4,64.0 632.0,42.0"
                              fill="none"
                              style={{ stroke: "var(--pri)" }}
                              strokeWidth="2.5"
                              strokeLinejoin="round"
                              strokeLinecap="round"
                            />
                            <circle cx="632" cy="42" r="4.5" style={{ fill: "var(--surface)", stroke: "var(--pri)" }} strokeWidth="2.5" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Overlapping Mobile Storefront Preview */}
                  <div style={{ position: "absolute", right: "-8px", bottom: "-8px" }} className="hide-m">
                    <div style={{ width: "212px", height: "418px", borderRadius: "32px", background: "#111", padding: "8px", boxShadow: "var(--sh-3)" }}>
                      <div className="t-tenant" style={{ width: "100%", height: "100%", borderRadius: "25px", overflow: "hidden", background: "var(--bg)", padding: "22px 12px 12px" }}>
                        <div className="font-b text-sm2">Masala House</div>
                        <div className="text-xs2 text-ink-3 mb-2">Direct Ordering · 25 min</div>
                        <div className="ph has-img" style={{ height: "84px", borderRadius: "12px" }}>
                          <img src="/img/themes/indian/d1.jpg" alt="Signature curry bowl" />
                        </div>
                        <div className="flex flex-col gap-2 mt-2.5">
                          {[
                            ["/img/themes/italian/d4.jpg", "Truffle Risotto", "$18.50"],
                            ["/img/themes/burger/d1.jpg", "Smash Burger", "$14.00"],
                            ["/img/themes/italian/d1.jpg", "Margherita Pizza", "$13.50"],
                          ].map(([src, dish, price]) => (
                            <div key={dish} className="flex items-center gap-2">
                              <div className="ph has-img" style={{ width: "36px", height: "36px", borderRadius: "9px" }}>
                                <img src={src} alt={dish} loading="lazy" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs2 font-b trunc">{dish}</div>
                                <div className="text-xs2 text-ink-3">{price}</div>
                              </div>
                              <span className="addb" style={{ width: "22px", height: "22px", borderRadius: "7px" }}>
                                <Icon name="plus" size={12} />
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="text-xs2 font-b mt-3 text-center" style={{ background: "var(--pri)", color: "#fff", borderRadius: "10px", padding: "8px 10px" }}>
                          Live Checkout · $0 Fee
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Metrics Band */}
          <section className="sec pt0">
            <div className="site-in">
              <div className="grid grid-cols-4 tab:grid-cols-2 mob:grid-cols-1 gap-4">
                {[
                  ["$0", "Commission on direct orders"],
                  [`${THEMES.length}`, "Designer storefront templates"],
                  ["36", "Full ordering & account pages"],
                  ["60s", "Automated tenant provisioning"],
                ].map(([val, label]) => (
                  <div key={label} className="card">
                    <div className="card-b text-center">
                      <div className="display" style={{ fontSize: "42px", color: "var(--pri-700)" }}>{val}</div>
                      <div className="text-sm2 text-ink-3 mt-1">{label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Live Provisioned Restaurants */}
          <section id="live-stores" className="sec pt0">
            <div className="site-in">
              <div className="flex items-end justify-between gap-4 flex-wrap mb-6">
                <div>
                  <span className="eyebrow"><Icon name="store" size={14} /> Active Client Storefronts</span>
                  <h2 className="display sec-t mt-3">Live provisioned restaurants</h2>
                  <p className="text-ink-3 mt-1">Real stores currently running on isolated tenant databases across Sapience Cloud.</p>
                </div>
                <Link href="/launch" className="btn primary">
                  <Icon name="plus" size={16} /> Provision New Store
                </Link>
              </div>

              {loadingTenants ? (
                <div className="grid grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 gap-4">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="card">
                      <div className="sk" style={{ height: "160px", borderRadius: "16px 16px 0 0" }} />
                      <div className="card-b space-y-2">
                        <div className="sk" style={{ height: "18px", width: "60%" }} />
                        <div className="sk" style={{ height: "14px", width: "85%" }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : liveTenants.length === 0 ? (
                <div className="card">
                  <div className="empty">
                    <div className="eic"><Icon name="store" size={26} /></div>
                    <h3>Be the first live restaurant on this instance</h3>
                    <p>Use the 60-second Launch Wizard to pick a theme, create an isolated database, and go live immediately.</p>
                    <Link href="/launch" className="btn primary">
                      <Icon name="sparkle" size={16} /> Launch First Restaurant
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="tc-grid">
                  {liveTenants.map((t) => {
                    const tid = t.themeConfig?.themeId || "masala";
                    const themeObj = THEMES.find((x) => x.id === tid) || THEMES[0];
                    return (
                      <div key={t.tenantId} className="tc-card">
                        <div className="tc-shot">
                          <div className="tc-bar">
                            <i /><i /><i />
                            <span>{t.customDomain || `${t.subdomain}.sapienceresto.com`}</span>
                          </div>
                          <div className="tc-desk">
                            <img src={`/img/catalog/${themeObj.id}-d.jpg`} alt={`${t.name} storefront`} loading="lazy" />
                          </div>
                          <span className="tc-new" style={{ left: "22px" }}>{String(t.plan || "growth").toUpperCase()}</span>
                          <div className="tc-hover">
                            <Link href={`/site/${t.tenantId}/homepage`} className="btn primary sm">
                              <Icon name="eye" size={15} /> Open Storefront
                            </Link>
                          </div>
                        </div>
                        <div className="tc-b">
                          <div className="flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="tc-name trunc">{t.name}</div>
                              <div className="text-sm2 text-ink-3 trunc">{t.cuisine} · Theme: {themeObj.name}</div>
                            </div>
                            <span className="badge ok">Live</span>
                          </div>
                          <p className="text-sm2 text-ink-2 trunc">{t.tagline || `Order direct from ${t.name}`}</p>
                          <div className="flex items-center gap-2 mt-auto pt-2">
                            <Link href={`/site/${t.tenantId}/homepage`} className="btn sm primary flex-1 justify-center">
                              Open Storefront
                            </Link>
                            <Link href={`/site/${t.tenantId}/menu-landing`} className="btn sm flex-1 justify-center">
                              Live Menu
                            </Link>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          {/* Interactive 30-Theme Catalog */}
          <section id="themes" className="sec pt0">
            <div className="site-in">
              <div className="text-center" style={{ maxWidth: "740px", margin: "0 auto 36px" }}>
                <span className="eyebrow"><Icon name="palette" size={14} /> Theme Catalog</span>
                <h2 className="display sec-t mt-3">{THEMES.length} restaurant themes, ready to launch</h2>
                <p className="lead mt-3">
                  Desktop + mobile commerce storefronts tailored for every cuisine. Preview any design live or launch your store with it pre-configured in one click.
                </p>
              </div>

              <div className="tg-stats">
                <div><Icon name="palette" size={20} /><b>{THEMES.length}</b><span>designer themes</span></div>
                <div><Icon name="phone" size={20} /><b>36</b><span>pages per theme</span></div>
                <div><Icon name="zap" size={20} /><b>Responsive</b><span>mobile &amp; desktop</span></div>
                <div><Icon name="sparkle" size={20} /><b>1-click</b><span>theme switching</span></div>
              </div>

              <div className="tg-bar">
                <div className="chips" role="tablist" aria-label="Filter themes by dining category">
                  {THEME_FILTERS.map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={themeFilter === key}
                      className={`chip ${themeFilter === key ? "on" : ""}`}
                      onClick={() => setThemeFilter(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="inp-ic" style={{ width: "240px" }}>
                    <Icon name="search" size={16} />
                    <input
                      className="inp sm"
                      type="search"
                      aria-label="Search restaurant themes"
                      placeholder="Search cuisine or theme…"
                      value={themeQuery}
                      onChange={(e) => setThemeQuery(e.target.value)}
                    />
                  </div>
                  <span className="text-sm2 text-ink-3">{filteredThemes.length} themes</span>
                </div>
              </div>

              {filteredThemes.length === 0 ? (
                <div className="card">
                  <div className="empty">
                    <div className="eic"><Icon name="search" size={24} /></div>
                    <h3>No themes matched your filter</h3>
                    <p>Try clearing your search term or switching back to All {THEMES.length} themes.</p>
                    <button type="button" className="btn primary" onClick={() => { setThemeFilter("all"); setThemeQuery(""); }}>
                      Show All Themes
                    </button>
                  </div>
                </div>
              ) : (
                <div className="tc-grid">
                  {filteredThemes.map((t, idx) => (
                    <div key={t.id} className="tc-card">
                      <div className="tc-shot">
                        <div className="tc-bar">
                          <i /><i /><i />
                          <span>{t.id}.sapienceresto.com</span>
                        </div>
                        <div className="tc-desk">
                          <img src={`/img/catalog/${t.id}-d.jpg`} alt={`${t.name} desktop storefront`} loading="lazy" />
                        </div>
                        <div className="tc-phone">
                          <img src={`/img/catalog/${t.id}-m.jpg`} alt={`${t.name} mobile storefront`} loading="lazy" />
                        </div>
                        <span className="tc-num">{String(idx + 1).padStart(2, "0")}</span>
                        {isDarkTheme(t) && <span className="tc-new">Dark UI</span>}
                        <div className="tc-hover">
                          <Link href={`/storefront/${t.id}/homepage`} className="btn primary sm">
                            <Icon name="eye" size={15} /> Live Preview
                          </Link>
                        </div>
                      </div>

                      <div className="tc-b">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <div className="tc-name trunc">{t.name}</div>
                            <div className="text-sm2 text-ink-3 trunc">{t.cuisine}</div>
                          </div>
                          <span className="tag">Included</span>
                        </div>

                        <div className="tc-meta">
                          <div className="tc-sw" title="Theme colour palette">
                            {[t.c.pri, t.c.acc, t.c.dark, t.c.bg].map((hex, k) => (
                              <i key={`${hex}-${k}`} style={{ background: hex }} />
                            ))}
                          </div>
                          <div className="tc-font">
                            <b style={{ fontFamily: t.fd, fontWeight: t.fdw || 600 }}>Aa</b>
                            <span className="text-xs2 text-ink-3 trunc">{getThemeFontLabel(t)}</span>
                          </div>
                        </div>

                        <div className="tc-tags">
                          <span>{t.hero || "signature"} hero</span>
                          <span>{t.card || "card"} menu</span>
                          {isDarkTheme(t) && <span>dark mode</span>}
                        </div>

                        <div className="flex items-center gap-2 mt-1">
                          <Link href={`/storefront/${t.id}/homepage`} className="btn sm flex-1 justify-center">
                            <Icon name="eye" size={15} /> Preview
                          </Link>
                          <Link href={`/launch?theme=${encodeURIComponent(t.id)}`} className="btn sm primary flex-1 justify-center">
                            Use Theme
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* 9-Module Platform Grid */}
          <section id="platform" className="sec pt0">
            <div className="site-in">
              <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                <span className="eyebrow">Platform Capabilities</span>
                <h2 className="display sec-t mt-3">One operating system, every channel</h2>
                <p className="lead mt-3">
                  Online ordering, POS, kitchen displays, dine-in QR, reservations, CRM, and Control Plane governance synced in real time.
                </p>
              </div>
              <div className="grid grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 gap-4">
                {PLATFORM_CAPABILITIES.map(([ic, title, desc]) => (
                  <div key={title} className="card hover">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name={ic} size={22} /></div>
                      <h3 className="text-md2 font-b">{title}</h3>
                      <p className="text-sm2 text-ink-3 mt-2">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section className="sec pt0">
            <div className="site-in">
              <div className="text-center" style={{ maxWidth: "700px", margin: "0 auto 36px" }}>
                <span className="eyebrow">How It Works</span>
                <h2 className="display sec-t mt-3">Client live in 3 simple steps</h2>
              </div>
              <div className="grid grid-cols-3 mob:grid-cols-1 gap-4">
                {[
                  ["01", "Enter store & owner details", "Fill restaurant name, unique subdomain, address, and owner credentials in the verified Launch Wizard."],
                  ["02", "Pick & brand your theme", "Choose from 30 restaurant themes, customize brand colors, tagline, and pre-seed dishes."],
                  ["03", "Auto-provision & sell", "Isolated DB, menu, POS, KDS, QR tables & Stripe checkout go live automatically in seconds."],
                ].map(([numLabel, title, desc]) => (
                  <div key={numLabel} className="card">
                    <div className="card-b p-5">
                      <div className="display" style={{ fontSize: "40px", color: "var(--pri)" }}>{numLabel}</div>
                      <h3 className="text-md2 font-b mt-2">{title}</h3>
                      <p className="text-sm2 text-ink-3 mt-2">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Pricing */}
          <section id="pricing" className="sec pt0">
            <div className="site-in">
              <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 32px" }}>
                <span className="eyebrow">Transparent SaaS Pricing</span>
                <h2 className="display sec-t mt-3">Simple plans that scale with every restaurant</h2>
                <p className="lead mt-3">Switch billing frequency or upgrade plans anytime from Merchant Admin or Control Plane.</p>
              </div>

              <div className="flex items-center justify-center mb-8">
                <div className="seg" role="tablist" aria-label="Billing interval">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === "monthly"}
                    className={billingCycle === "monthly" ? "on" : ""}
                    onClick={() => setBillingCycle("monthly")}
                  >
                    Monthly
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={billingCycle === "yearly"}
                    className={billingCycle === "yearly" ? "on" : ""}
                    onClick={() => setBillingCycle("yearly")}
                  >
                    Yearly · save 20%
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 mob:grid-cols-1 gap-4">
                {PLANS.map((plan) => {
                  const price = billingCycle === "yearly" ? plan.yearly : plan.monthly;
                  return (
                    <div key={plan.id} className={`card price-card ${plan.popular ? "pop" : ""}`}>
                      {plan.popular ? (
                        <span className="badge pri nd" style={{ alignSelf: "flex-start" }}>Most popular</span>
                      ) : (
                        <span style={{ height: "22px" }} />
                      )}
                      <div>
                        <div className="text-[18px] font-b">{plan.name}</div>
                        <div className="text-sm2 text-ink-3">{plan.subtitle}</div>
                      </div>
                      <div className="amt">
                        ${price}
                        <span className="text-md2 text-ink-3" style={{ fontWeight: 500 }}>/mo</span>
                      </div>
                      <div className="text-xs2 text-ink-3" style={{ marginTop: "-10px" }}>
                        {billingCycle === "yearly" ? `billed annually · $${plan.monthly}/mo month-to-month` : "billed monthly · cancel anytime"}
                      </div>
                      <Link
                        href={`/launch?plan=${plan.id}`}
                        className={`btn btn-block lg ${plan.popular ? "primary" : ""}`}
                      >
                        Start with {plan.name}
                      </Link>
                      <div className="flex flex-col gap-2.5">
                        {plan.features.map((feat) => (
                          <div key={feat} className="tick">
                            <Icon name="check" size={16} />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="sec pt0">
            <div className="site-in" style={{ maxWidth: "880px" }}>
              <h2 className="display sec-t text-center mb-6">Frequently asked questions</h2>
              <div className="space-y-3">
                {FAQS.map(([q, a], idx) => (
                  <details key={q} className="card" open={idx === 0}>
                    <summary className="card-b font-b" style={{ cursor: "pointer" }}>{q}</summary>
                    <div className="card-b text-ink-2" style={{ paddingTop: 0 }}>{a}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Gradient Final CTA */}
          <section className="sec pt0">
            <div className="site-in">
              <div className="card grad" style={{ borderRadius: "28px" }}>
                <div className="card-b text-center" style={{ padding: "56px 24px" }}>
                  <h2 className="display sec-t" style={{ color: "#fff" }}>Ready to launch a live restaurant storefront?</h2>
                  <p className="lead mt-3" style={{ color: "rgba(255,255,255,.9)" }}>
                    Isolated MongoDB, 30 themes, Cloud POS, and KDS provisioned automatically in 60 seconds.
                  </p>
                  <div className="flex items-center gap-3 justify-center mt-6 flex-wrap">
                    <Link href="/launch" className="btn lg" style={{ background: "#fff", color: "var(--pri-700)", border: 0 }}>
                      <Icon name="sparkle" size={17} />
                      <span>Launch Restaurant Now</span>
                    </Link>
                    <Link href="/merchant-login" className="btn lg" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
                      <span>Merchant Sign In</span>
                    </Link>
                    <Link href="/super-admin-login" className="btn lg" style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,.4)" }}>
                      <span>Super Admin Control Plane</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Dark Platform Footer */}
        <footer className="foot" style={{ paddingBottom: "56px" }}>
          <div className="site-in">
            <div className="grid gap-4 c-foot">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="logo">S</span>
                  <b style={{ color: "#fff" }}>Sapience RestaurantCloud</b>
                </div>
                <p className="text-sm2 mt-3" style={{ maxWidth: "290px" }}>
                  Multi-tenant commerce, Cloud POS, real-time KDS &amp; white-label mobile platform for modern restaurants.
                </p>
              </div>
              <div>
                <h4>Platform</h4>
                <a href="#live-stores">Live Storefronts</a>
                <a href="#themes">30 Storefront Themes</a>
                <a href="#platform">Omnichannel Suite</a>
                <a href="#pricing">SaaS Plans</a>
              </div>
              <div>
                <h4>Portals</h4>
                <Link href="/launch">Launch Wizard</Link>
                <Link href="/merchant-login">Merchant Admin</Link>
                <Link href="/super-admin-login">Super Admin</Link>
              </div>
              <div>
                <h4>Operations</h4>
                <Link href="/pos/pos-login">Cloud POS</Link>
                <Link href="/kds/kds-station-queue">Kitchen Display (KDS)</Link>
              </div>
              <div>
                <h4>Architecture</h4>
                <a href="#faq">Isolated Tenant DBs</a>
                <a href="#platform">Role-Verified Auth &amp; 2FA</a>
                <a href="#themes">Custom Domain SSL</a>
              </div>
            </div>
            <hr style={{ borderColor: "#2A3035", margin: "32px 0 16px" }} />
            <div className="flex items-center justify-between text-sm2 flex-wrap gap-2">
              <span>© 2026 Sapience Global · RestaurantCloud SaaS</span>
              <span>Production Multi-Tenant Engine</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

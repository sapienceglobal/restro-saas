"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { THEMES, timg } from "@/lib/themes";
import { platformAPI } from "@/lib/api";

export default function HomePage() {
  const [liveTenants, setLiveTenants] = useState([]);
  const [loadingTenants, setLoadingTenants] = useState(true);

  useEffect(() => {
    platformAPI
      .getPublicDirectory()
      .then((res) => setLiveTenants(res.data || []))
      .catch(() => {})
      .finally(() => setLoadingTenants(false));
  }, []);

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      {/* Production Navigation Header */}
      <header style={{ borderBottom: "1px solid var(--bd)", background: "var(--bg)" }}>
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="sq lg" style={{ background: "var(--pri)", color: "#fff" }}><b>S</b></span>
            <div>
              <div className="text-[19px] font-bold">Sapience RestaurantCloud</div>
              <div className="text-xs2 text-ink-3">Multi-Tenant Restaurant Commerce, POS, KDS &amp; Mobile SaaS</div>
            </div>
          </div>

          <nav className="flex items-center gap-4 text-sm2 flex-wrap">
            <a href="#live-stores" className="text-ink-2">Live Stores</a>
            <a href="#themes" className="text-ink-2">30 Themes</a>
            <a href="#pricing" className="text-ink-2">Pricing</a>
            <Link href="/merchant-login" className="btn sm"><Icon name="store" size={14} /> Merchant Portal</Link>
            <Link href="/pos/pos-login" className="btn sm"><Icon name="monitor" size={14} /> POS</Link>
            <Link href="/kds/kds-station-queue" className="btn sm"><Icon name="flame" size={14} /> KDS</Link>
            <Link href="/super-admin-login" className="btn sm"><Icon name="shield" size={14} /> Super Admin</Link>
            <Link href="/launch" className="btn primary sm"><Icon name="sparkle" size={14} /> Launch Store</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 py-12 space-y-14">
        {/* Hero */}
        <section className="card overflow-hidden">
          <div className="card-b p-10 mob:p-6" style={{ background: "linear-gradient(135deg, rgba(138,55,15,0.06), rgba(14,143,138,0.06))" }}>
            <span className="badge ok">Production Multi-Tenant SaaS</span>
            <h1 className="text-[38px] mob:text-[28px] font-bold mt-3" style={{ lineHeight: 1.15, maxWidth: "780px" }}>
              Launch Your Restaurant’s Online Ordering Website, POS, Kitchen Display &amp; Mobile App in 60 Seconds
            </h1>
            <p className="text-ink-2 mt-4" style={{ maxWidth: "680px", lineHeight: 1.65 }}>
              Every restaurant gets an isolated MongoDB tenant database, zero-touch custom domain SSL, real-time Socket.io Kitchen Display, Cloud POS register, Stripe payments, loyalty &amp; referrals, and automated white-label Android/iOS builds.
            </p>
            <div className="flex items-center gap-3 mt-6 flex-wrap">
              <Link href="/launch" className="btn primary lg">
                <Icon name="sparkle" size={17} /> Launch Your Restaurant Now
              </Link>
              <Link href="/merchant-login" className="btn lg">
                <Icon name="store" size={17} /> Merchant Admin Login
              </Link>
              <Link href="/super-admin-login" className="btn lg">
                <Icon name="shield" size={17} /> Control Plane Admin
              </Link>
            </div>
          </div>
        </section>

        {/* Live Provisioned Restaurants */}
        <section id="live-stores">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
            <div>
              <h2 className="text-[22px] font-bold">Live Provisioned Restaurants</h2>
              <p className="text-sm2 text-ink-3">Active stores running in isolated tenant databases on Sapience Cloud</p>
            </div>
            <Link href="/launch" className="btn sm primary">Provision New Store</Link>
          </div>

          {loadingTenants ? (
            <div className="card"><div className="card-b">Loading live restaurants…</div></div>
          ) : liveTenants.length === 0 ? (
            <div className="card"><div className="card-b">No active stores yet. Click Launch Store to create the first one.</div></div>
          ) : (
            <div className="grid grid-cols-3 gap-4 tab:grid-cols-2 mob:grid-cols-1">
              {liveTenants.map((t) => (
                <div key={t.tenantId} className="card">
                  <div className="card-b space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <b className="text-[17px]">{t.name}</b>
                        <div className="text-xs2 text-ink-3">{t.cuisine} · Theme: {t.themeConfig?.themeId || "masala"}</div>
                      </div>
                      <span className="badge ok uppercase">{t.plan || "growth"}</span>
                    </div>
                    <p className="text-xs2 text-ink-2 truncate">{t.tagline || `Order direct from ${t.name}`}</p>
                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      <Link href={`/site/${t.tenantId}/homepage`} className="btn sm primary">
                        Open Storefront
                      </Link>
                      <Link href={`/site/${t.tenantId}/menu-landing`} className="btn sm">
                        Live Menu
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 30 Theme Catalog */}
        <section id="themes">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
            <div>
              <h2 className="text-[22px] font-bold">{THEMES.length} Industry Storefront Themes</h2>
              <p className="text-sm2 text-ink-3">Preview any theme or launch a live tenant pre-configured with it</p>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-3 tab:grid-cols-3 mob:grid-cols-2">
            {THEMES.map((t, i) => (
              <div key={t.id} className="card overflow-hidden">
                <Link href={`/storefront/${t.id}/homepage`}>
                  <div className="pimg" style={{ height: 96 }}><img src={timg(t, "hero")} alt={t.name} loading="lazy" /></div>
                </Link>
                <div className="p-2.5 space-y-2">
                  <div className="text-sm2 font-b truncate">{i + 1}. {t.name}</div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-1">
                      {[t.c.pri, t.c.acc, t.c.dark].map((c) => (
                        <i key={c} className="w-3.5 h-3.5 rounded-full inline-block" style={{ background: c }} />
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-xs2">
                      <Link href={`/storefront/${t.id}/homepage`} className="underline">Preview</Link>
                      <Link href={`/launch?theme=${encodeURIComponent(t.id)}`} className="font-b underline" style={{ color: "var(--pri)" }}>Use</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing">
          <h2 className="text-[22px] font-bold mb-4">Simple SaaS Plans</h2>
          <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
            {[
              ["Starter", "$39/mo", ["Live 30-Theme Ordering Storefront", "Isolated Tenant Database", "Stripe Checkout & Promo Coupons", "Merchant Menu & Order Inbox"]],
              ["Growth", "$79/mo", ["Everything in Starter", "Cloud POS & Live KDS Display", "Table Reservations & Catering CRM", "Custom Domain + Loyalty & Referrals"]],
              ["Enterprise", "$199/mo", ["Everything in Growth", "White-Label Flutter Customer App APK", "Unified Merchant App Access", "Priority Control Plane Support"]],
            ].map(([name, price, feats]) => (
              <div key={name} className="card">
                <div className="card-b space-y-4">
                  <div>
                    <div className="text-sm2 font-b text-ink-3">{name}</div>
                    <div className="text-[30px] font-bold mt-1">{price}</div>
                  </div>
                  <ul className="space-y-2 text-sm2">
                    {feats.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Icon name="check" size={15} /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/launch?plan=${name.toLowerCase()}`} className="btn primary btn-block">Start with {name}</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

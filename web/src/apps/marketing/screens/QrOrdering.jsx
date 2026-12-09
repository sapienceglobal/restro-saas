/* Marketing website · QR ordering
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function QrOrdering() {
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
                      <Icon name="qr" size={14} />
                      {" QR ordering"}
                    </span>
                    <h1 className="display hero-t mt-4">Scan, order and pay at the table.</h1>
                    <p className="lead mt-4">
                      Each table gets a signed QR code. Guests browse, order more rounds, call the waiter and split the bill — from their phone.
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
                        <div className="text-[30px] b font-b">+18%</div>
                        <div className="sm text-sm2 m text-ink-3">spend per table</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">−9 min</div>
                        <div className="sm text-sm2 m text-ink-3">table turn</div>
                      </div>
                      <div>
                        <div className="text-[30px] b font-b">0</div>
                        <div className="sm text-sm2 m text-ink-3">apps to install</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-6 justify-center flex-wrap" style={{ alignItems: "center" }}>
                      <div className="qr">
                        <svg width="150" height="150" viewBox="0 0 150 150">
                          <rect x="60" y="0" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="0" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="0" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="6" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="6" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="12" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="12" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="12" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="12" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="12" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="18" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="18" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="18" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="18" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="18" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="24" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="24" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="24" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="24" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="24" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="24" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="30" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="30" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="30" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="30" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="30" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="36" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="36" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="36" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="42" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="42" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="42" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="42" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="42" width="6.2" height="6.2" fill="#111" />
                          <rect x="12" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="42" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="48" width="6.2" height="6.2" fill="#111" />
                          <rect x="0" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="12" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="18" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="30" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="54" width="6.2" height="6.2" fill="#111" />
                          <rect x="6" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="42" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="60" width="6.2" height="6.2" fill="#111" />
                          <rect x="24" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="42" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="66" width="6.2" height="6.2" fill="#111" />
                          <rect x="0" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="12" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="72" width="6.2" height="6.2" fill="#111" />
                          <rect x="0" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="6" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="30" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="42" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="78" width="6.2" height="6.2" fill="#111" />
                          <rect x="6" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="84" width="6.2" height="6.2" fill="#111" />
                          <rect x="6" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="12" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="30" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="42" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="90" width="6.2" height="6.2" fill="#111" />
                          <rect x="18" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="24" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="36" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="42" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="96" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="102" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="96" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="108" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="114" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="114" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="114" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="114" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="114" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="144" y="120" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="126" width="6.2" height="6.2" fill="#111" />
                          <rect x="72" y="126" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="126" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="126" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="126" width="6.2" height="6.2" fill="#111" />
                          <rect x="54" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="102" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="132" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="60" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="78" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="84" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="120" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="126" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="132" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="138" width="6.2" height="6.2" fill="#111" />
                          <rect x="48" y="144" width="6.2" height="6.2" fill="#111" />
                          <rect x="66" y="144" width="6.2" height="6.2" fill="#111" />
                          <rect x="90" y="144" width="6.2" height="6.2" fill="#111" />
                          <rect x="108" y="144" width="6.2" height="6.2" fill="#111" />
                          <rect x="138" y="144" width="6.2" height="6.2" fill="#111" />
                          <rect x="0" y="0" width="42" height="42" fill="#111" />
                          <rect x="6" y="6" width="30" height="30" fill="#fff" />
                          <rect x="12" y="12" width="18" height="18" fill="#111" />
                          <rect x="108" y="0" width="42" height="42" fill="#111" />
                          <rect x="114" y="6" width="30" height="30" fill="#fff" />
                          <rect x="120" y="12" width="18" height="18" fill="#111" />
                          <rect x="0" y="108" width="42" height="42" fill="#111" />
                          <rect x="6" y="114" width="30" height="30" fill="#fff" />
                          <rect x="12" y="120" width="18" height="18" fill="#111" />
                        </svg>
                      </div>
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
            <section className="sec pt0">
              <div className="site-in">
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <h2 className="display sec-t mt-4">Faster service, happier guests</h2>
                </div>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="users" size={22} /></div>
                      <h3 className="text-md2">Group ordering</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Everyone at the table adds to the same tab.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="bell" size={22} /></div>
                      <h3 className="text-md2">Call waiter</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Request water, the bill or help with a tap.</p>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b p-5">
                      <div className="feat-ic"><Icon name="card" size={22} /></div>
                      <h3 className="text-md2">Pay at table</h3>
                      <p className="sm text-sm2 m text-ink-3 mt-2">Split evenly or by item, add a tip and leave.</p>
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
                          <span>Auto-accept or staff approval</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Works alongside waiter app</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Multi-language menus</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Allergen filters for guests</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h2 className="display sec-t">Secure table sessions</h2>
                    <p className="lead mt-3">
                      Codes are unique per table and sessions expire automatically — no rogue orders from home.
                    </p>
                    <div className="mt-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Auto-accept or staff approval</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Works alongside waiter app</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Multi-language menus</span>
                        </div>
                        <div className="tick">
                          <Icon name="checkc" size={18} />
                          <span>Allergen filters for guests</span>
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

/* Merchant onboarding · Branding & logo
   Converted from the HTML design (assets/js/screens/onboarding.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function BrandingLogo() {
  return (
    <>
      <div style={{ minHeight: "100%" }}>
        <div className="ob">
          <aside className="ob-rail">
            <Link className="ob-brand" href="/marketing">
              <span className="logo">S</span>
              <div>
                <b>Sapience</b>
                <small>Restaurant setup</small>
              </div>
            </Link>
            <div className="ob-prog">
              <div className="flex items-center justify-between">
                <span className="xs text-xs2">Your progress</span>
                <b>83%</b>
              </div>
              <div className="bar2"><i style={{ width: "83%" }} /></div>
              <div className="xs text-xs2 mt-2" style={{ opacity: ".7" }}>Step 15 of 18 · about 3 min left</div>
            </div>
            <nav className="ob-steps">
              <div className="ob-grp">Account</div>
              <Act as="a" go="/onboarding/create-account" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Create account</span>
              </Act>
              <Act as="a" go="/onboarding/verify-email-phone" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Verify email / phone</span>
              </Act>
              <div className="ob-grp">Business</div>
              <Act as="a" go="/onboarding/business-profile" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Business profile</span>
              </Act>
              <Act as="a" go="/onboarding/legal-tax-details" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Legal / tax details</span>
              </Act>
              <Act as="a" go="/onboarding/restaurant-category" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Restaurant category</span>
              </Act>
              <div className="ob-grp">Plan</div>
              <Act as="a" go="/onboarding/choose-subscription" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Choose subscription</span>
              </Act>
              <Act as="a" go="/onboarding/payment-method" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Payment method</span>
              </Act>
              <Act as="a" go="/onboarding/trial-activation" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Trial activation</span>
              </Act>
              <div className="ob-grp">Location</div>
              <Act as="a" go="/onboarding/create-first-location" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Create first location</span>
              </Act>
              <Act as="a" go="/onboarding/operating-hours" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Operating hours</span>
              </Act>
              <Act as="a" go="/onboarding/service-modes" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Service modes</span>
              </Act>
              <Act as="a" go="/onboarding/delivery-zones" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Delivery zones</span>
              </Act>
              <div className="ob-grp">Menu</div>
              <Act as="a" go="/onboarding/menu-import" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Menu import</span>
              </Act>
              <Act as="a" go="/onboarding/menu-item-editor" className="ob-step done">
                <span className="dot2"><Icon name="check" size={13} /></span>
                <span className="lb">Menu item editor</span>
              </Act>
              <div className="ob-grp">Brand</div>
              <Act as="a" go="/onboarding/branding-logo" className="ob-step on">
                <span className="dot2">15</span>
                <span className="lb">{"Branding & logo"}</span>
              </Act>
              <Act as="a" go="/onboarding/domain-subdomain" className="ob-step">
                <span className="dot2">16</span>
                <span className="lb">Domain / subdomain</span>
              </Act>
              <div className="ob-grp">Launch</div>
              <Act as="a" go="/onboarding/payment-gateway-setup" className="ob-step">
                <span className="dot2">17</span>
                <span className="lb">Payment gateway setup</span>
              </Act>
              <Act as="a" go="/onboarding/go-live-checklist" className="ob-step">
                <span className="dot2">18</span>
                <span className="lb">Go-live checklist</span>
              </Act>
            </nav>
          </aside>
          <div className="ob-main">
            <header className="ob-top">
              <div className="flex items-center gap-2 sm text-sm2 m text-ink-3">
                <span className="hide-m">Brand</span>
                <span className="hide-m"><Icon name="chevR" size={12} /></span>
                <b style={{ color: "var(--ink)" }}>{"Branding & logo"}</b>
              </div>
              <div className="ob-mprog only-m"><i style={{ width: "83%" }} /></div>
              <div className="ml-auto flex items-center gap-2">
                <span className="badge ok hide-m">Saved just now</span>
                <button className="btn ghost sm"><span>{"Save & exit"}</span></button>
                <button className="ibtn"><Icon name="help" size={19} /></button>
              </div>
            </header>
            <div className="ob-body">
              <div className="ob-center">
                <div className="ob-kick">
                  <span>Step 15</span>
                  Brand
                </div>
                <h1 className="ob-title">Make it yours</h1>
                <p className="ob-sub">Logo, colors and theme for your storefront.</p>
                <div className="ob-card">
                  <div className="form">
                    <div className="field">
                      <label>Choose a theme</label>
                      <Choice as="div" item=":scope>.ob-th" className="ob-themes">
                        <div className="ob-th on">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/indian/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Yeseva One', Georgia, serif", fontWeight: "400" }}>Masala House</div>
                          <div className="sw3">
                            <i style={{ background: "#7A1420" }} />
                            <i style={{ background: "#F2B33D" }} />
                            <i style={{ background: "#FBF6EF" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/italian/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: "600" }}>
                            Trattoria Nonna
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#B3342A" }} />
                            <i style={{ background: "#5E7A3A" }} />
                            <i style={{ background: "#F6F1E7" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/sushi/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Shippori Mincho', Georgia, serif", fontWeight: "700" }}>
                            Kiku Omakase
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#D7263D" }} />
                            <i style={{ background: "#C9A86A" }} />
                            <i style={{ background: "#0E0E0F" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/bbq/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Bebas Neue', Impact, sans-serif", fontWeight: "400", textTransform: "uppercase" }}>
                            {"Smoke & Oak"}
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#E2572B" }} />
                            <i style={{ background: "#F2B33D" }} />
                            <i style={{ background: "#16130F" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/cafe/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: "400" }}>
                            Petit Café
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#6B3F2A" }} />
                            <i style={{ background: "#F4B6C2" }} />
                            <i style={{ background: "#FDF6F1" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/healthy/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Outfit', system-ui, sans-serif", fontWeight: "750" }}>Verde Bowls</div>
                          <div className="sw3">
                            <i style={{ background: "#1F7A4D" }} />
                            <i style={{ background: "#C6E86B" }} />
                            <i style={{ background: "#F3F7EF" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/mexican/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Lilita One', Impact, sans-serif", fontWeight: "400", textTransform: "uppercase" }}>
                            La Taquería
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#E4335B" }} />
                            <i style={{ background: "#12A39A" }} />
                            <i style={{ background: "#FFF7EC" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/fine/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Cormorant', Georgia, serif", fontWeight: "500", textTransform: "uppercase" }}>
                            Maison Noir
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#C9A35B" }} />
                            <i style={{ background: "#EDE6D8" }} />
                            <i style={{ background: "#0B0B0B" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/chinese/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Marcellus', Georgia, serif", fontWeight: "400" }}>Golden Dragon</div>
                          <div className="sw3">
                            <i style={{ background: "#B3121B" }} />
                            <i style={{ background: "#D4A017" }} />
                            <i style={{ background: "#FFF8F0" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/burger/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Archivo Black', Impact, sans-serif", fontWeight: "400", textTransform: "uppercase" }}>
                            Stack Burger Co.
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#FFC72C" }} />
                            <i style={{ background: "#111111" }} />
                            <i style={{ background: "#FFFBEF" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/thai/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Righteous', Impact, sans-serif", fontWeight: "400", textTransform: "uppercase" }}>
                            Siam Street
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#0F7B45" }} />
                            <i style={{ background: "#F2A20C" }} />
                            <i style={{ background: "#FFF9EC" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/korean/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: "700", textTransform: "uppercase" }}>
                            Seoul Grill
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#FF3D7F" }} />
                            <i style={{ background: "#21D4C2" }} />
                            <i style={{ background: "#121014" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/greek/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: "400" }}>Aegean Table</div>
                          <div className="sw3">
                            <i style={{ background: "#1D4E9E" }} />
                            <i style={{ background: "#F2B544" }} />
                            <i style={{ background: "#F7FAFD" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/steak/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Libre Baskerville', Georgia, serif", fontWeight: "700", textTransform: "uppercase" }}>
                            Prime Cut
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#B8452A" }} />
                            <i style={{ background: "#D9A441" }} />
                            <i style={{ background: "#17110D" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/seafood/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Abril Fatface', Georgia, serif", fontWeight: "400" }}>
                            {"Harbor & Catch"}
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#0E4C6E" }} />
                            <i style={{ background: "#F26B5B" }} />
                            <i style={{ background: "#F4F8FA" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/lebanese/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: "400" }}>{"Cedar & Olive"}</div>
                          <div className="sw3">
                            <i style={{ background: "#3F6B3A" }} />
                            <i style={{ background: "#C86B3C" }} />
                            <i style={{ background: "#FAF6EE" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/diner/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Righteous', Impact, sans-serif", fontWeight: "400", textTransform: "uppercase" }}>
                            Sunny Side Diner
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#E2302F" }} />
                            <i style={{ background: "#14A5A0" }} />
                            <i style={{ background: "#FFFDF6" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/dessert/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Fredoka', system-ui, sans-serif", fontWeight: "700" }}>
                            {"Scoop & Sprinkle"}
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#E8559A" }} />
                            <i style={{ background: "#7C5CFF" }} />
                            <i style={{ background: "#FFF7FB" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/vietnamese/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", fontWeight: "700" }}>
                            Pho Saigon
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#C8322B" }} />
                            <i style={{ background: "#2F7D32" }} />
                            <i style={{ background: "#F6FAF3" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/tapas/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Abril Fatface', Georgia, serif", fontWeight: "400" }}>Casa Tapas</div>
                          <div className="sw3">
                            <i style={{ background: "#B83A1E" }} />
                            <i style={{ background: "#F4B400" }} />
                            <i style={{ background: "#FFF6EC" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/pizza/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: "800" }}>
                            Forno Rosso
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#C8102E" }} />
                            <i style={{ background: "#1F6F43" }} />
                            <i style={{ background: "#FFF8F0" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/turkish/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Alfa Slab One', Georgia, serif", fontWeight: "400", textTransform: "uppercase" }}>
                            Anatolia Grill
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#A4161A" }} />
                            <i style={{ background: "#D9A441" }} />
                            <i style={{ background: "#FAF5EE" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/moroccan/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Prata', Georgia, serif", fontWeight: "400" }}>Riad Marrakech</div>
                          <div className="sw3">
                            <i style={{ background: "#B4471F" }} />
                            <i style={{ background: "#0E6E73" }} />
                            <i style={{ background: "#FBF3EA" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/peruvian/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Syne', system-ui, sans-serif", fontWeight: "800", textTransform: "uppercase" }}>
                            Lima Cevichería
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#0E8C7F" }} />
                            <i style={{ background: "#FF6B4A" }} />
                            <i style={{ background: "#F4FBF9" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/caribbean/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Fredoka', system-ui, sans-serif", fontWeight: "700" }}>
                            Island Jerk Shack
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#0A7D3B" }} />
                            <i style={{ background: "#FFC400" }} />
                            <i style={{ background: "#FFFBEA" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/ethiopian/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Libre Baskerville', Georgia, serif", fontWeight: "700" }}>
                            Habesha Kitchen
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#2F6B3A" }} />
                            <i style={{ background: "#E0A21B" }} />
                            <i style={{ background: "#FBF6EC" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/poke/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Sora', system-ui, sans-serif", fontWeight: "800" }}>Aloha Poke Co.</div>
                          <div className="sw3">
                            <i style={{ background: "#0582A8" }} />
                            <i style={{ background: "#FF7A59" }} />
                            <i style={{ background: "#F2FAFC" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/deli/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Anton', Impact, sans-serif", fontWeight: "400", textTransform: "uppercase" }}>
                            Delancey Deli
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#1D4E89" }} />
                            <i style={{ background: "#E8B12A" }} />
                            <i style={{ background: "#FBF8F1" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/nepali/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Bitter', Georgia, serif", fontWeight: "800" }}>Himalaya Momo House</div>
                          <div className="sw3">
                            <i style={{ background: "#5B2A86" }} />
                            <i style={{ background: "#F2542D" }} />
                            <i style={{ background: "#F7F7FB" }} />
                          </div>
                        </div>
                        <div className="ob-th">
                          <div className="pimg" style={{ height: "100%", position: "absolute", inset: "0" }}>
                            <img src="/img/themes/sichuan/hero.jpg" alt="" loading="lazy" />
                          </div>
                          <div className="nm" style={{ fontFamily: "'Oswald', Impact, sans-serif", fontWeight: "700", textTransform: "uppercase" }}>
                            Chengdu Fire
                          </div>
                          <div className="sw3">
                            <i style={{ background: "#E8352B" }} />
                            <i style={{ background: "#F5B82E" }} />
                            <i style={{ background: "#140C0B" }} />
                          </div>
                        </div>
                      </Choice>
                      <div className="hint">Every theme includes the website and the mobile app. You can switch any time.</div>
                    </div>
                    <div className="field">
                      <label>Logo</label>
                      <div className="flex items-center gap-4">
                        <span className="ob-logo" style={{ background: "#7A1420", color: "#FFFFFF" }}>M</span>
                        <div className="dropzone f1 flex-1 min-w-0" style={{ padding: "16px" }}>
                          <Icon name="upload" size={20} />
                          <div className="sm text-sm2">Upload SVG or PNG · or keep the generated logo</div>
                        </div>
                      </div>
                    </div>
                    <div className="field">
                      <label>Brand colour</label>
                      <Choice as="div" item=":scope>.swatch" className="flex items-center gap-2 flex-wrap">
                        <span className="swatch on" style={{ background: "#7A1420" }} />
                        <span className="swatch" style={{ background: "#F2B33D" }} />
                        <span className="swatch" style={{ background: "#0E8F8A" }} />
                        <span className="swatch" style={{ background: "#2A65AA" }} />
                        <span className="swatch" style={{ background: "#1D2125" }} />
                        <span className="swatch" style={{ background: "#BE3D6B" }} />
                        <input className="inp sm" style={{ width: "110px" }} defaultValue="#7A1420" />
                      </Choice>
                    </div>
                  </div>
                </div>
                <div className="ob-nav">
                  <Act as="button" go="/onboarding/menu-item-editor" className="btn ghost lg">
                    <Icon name="arrowL" size={17} />
                    <span>Back</span>
                  </Act>
                  <div className="flex items-center gap-3">
                    <Act as="a" go="/onboarding/domain-subdomain" className="sm text-sm2 m text-ink-3" style={{ cursor: "pointer" }}>
                      Skip for now
                    </Act>
                    <Act as="button" go="/onboarding/domain-subdomain" className="btn primary lg">
                      <Icon name="arrowR" size={17} />
                      <span>Continue</span>
                    </Act>
                  </div>
                </div>
              </div>
              <aside className="ob-side hide-t">
                <div className="ob-pv">
                  <div className="flex items-center justify-between mb-2">
                    <span className="xs b uppercase tracking-[.06em] m text-ink-3">Live preview</span>
                    <span className="badge pri nd">Masala House</span>
                  </div>
                  <div className="ob-frame">
                    <div className="tw tw-masala b-pill nav-dark" style={{ "--t-fs": "'Kaushan Script', cursive", "--t-hl": "#F2B33D", "--t-bg": "#FBF6EF", "--t-surface": "#FFFFFF", "--t-soft": "#F7E8E2", "--t-ink": "#2A1612", "--t-ink2": "#5B4640", "--t-muted": "#8A7770", "--t-line": "#EEDDD3", "--t-pri": "#7A1420", "--t-pri-ink": "#FFFFFF", "--t-acc": "#F2B33D", "--t-acc-ink": "#2A1612", "--t-dark": "#1B0D0A", "--t-r": "18px", "--t-rs": "12px", "--t-fd": "'Yeseva One', Georgia, serif", "--t-fdw": "400", "--t-fb": "'Mulish', system-ui, sans-serif" }}>
                      <div className="ll-head" style={{ position: "static" }}>
                        <div className="in" style={{ height: "44px", padding: "0 12px", gap: "8px" }}>
                          <span className="ll-logo">
                            <span className="mk2" style={{ width: "26px", height: "26px", fontSize: "15px", borderRadius: "8px" }}>M</span>
                            <span className="w"><b style={{ fontSize: "15px" }}>Masala House</b></span>
                          </span>
                          <span className="ll-circ" style={{ width: "26px", height: "26px", marginLeft: "auto" }}>
                            <Icon name="cart" size={12} />
                          </span>
                        </div>
                      </div>
                      <div style={{ position: "relative", height: "150px", color: "#fff", overflow: "hidden" }}>
                        <div className="pimg" style={{ position: "absolute", inset: "0", height: "100%" }}>
                          <img src="/img/themes/indian/hero.jpg" alt="" loading="lazy" />
                        </div>
                        <div style={{ position: "absolute", inset: "0", background: "linear-gradient(90deg,color-mix(in srgb,#1B0D0A 92%,transparent),transparent 85%)" }} />
                        <div style={{ position: "relative", padding: "16px 14px" }}>
                          <div className="scr-t" style={{ fontSize: "16px", color: "var(--t-hl)" }}>Welcome to</div>
                          <div style={{ fontFamily: "'Yeseva One', Georgia, serif", fontWeight: "400", fontSize: "24px", lineHeight: ".95", textTransform: "uppercase" }}>
                            Masala
                            <br />
                            <span style={{ color: "var(--t-hl)" }}>House</span>
                          </div>
                          <span className="ll-btn p" style={{ height: "26px", padding: "0 10px", fontSize: "9px", marginTop: "10px" }}>
                            Order online
                          </span>
                        </div>
                      </div>
                      <div style={{ padding: "10px 12px 12px", background: "var(--t-bg)" }}>
                        <div style={{ fontSize: "9px", fontWeight: "900", letterSpacing: ".08em", textAlign: "center" }}>
                          EXPLORE OUR MENU
                        </div>
                        <div className="flex items-center justify-center gap-2 mt-2">
                          <div className="text-center" style={{ width: "44px" }}>
                            <div className="pimg" style={{ width: "40px", height: "40px", borderRadius: "50%", margin: "auto" }}>
                              <img src="/img/themes/indian/d4.jpg" alt="" loading="lazy" />
                            </div>
                            <div style={{ fontSize: "7px", fontWeight: "800", marginTop: "3px", textTransform: "uppercase" }}>Starters</div>
                          </div>
                          <div className="text-center" style={{ width: "44px" }}>
                            <div className="pimg" style={{ width: "40px", height: "40px", borderRadius: "50%", margin: "auto" }}>
                              <img src="/img/themes/indian/d5.jpg" alt="" loading="lazy" />
                            </div>
                            <div style={{ fontSize: "7px", fontWeight: "800", marginTop: "3px", textTransform: "uppercase" }}>Tandoor</div>
                          </div>
                          <div className="text-center" style={{ width: "44px" }}>
                            <div className="pimg" style={{ width: "40px", height: "40px", borderRadius: "50%", margin: "auto" }}>
                              <img src="/img/themes/indian/d1.jpg" alt="" loading="lazy" />
                            </div>
                            <div style={{ fontSize: "7px", fontWeight: "800", marginTop: "3px", textTransform: "uppercase" }}>Curries</div>
                          </div>
                          <div className="text-center" style={{ width: "44px" }}>
                            <div className="pimg" style={{ width: "40px", height: "40px", borderRadius: "50%", margin: "auto" }}>
                              <img src="/img/themes/indian/d2.jpg" alt="" loading="lazy" />
                            </div>
                            <div style={{ fontSize: "7px", fontWeight: "800", marginTop: "3px", textTransform: "uppercase" }}>Biryani</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="xs text-xs2 m text-ink-3 mt-2 flex items-center gap-1.5">
                    <Icon name="globe" size={13} />
                    masala-house.sapience.app
                  </div>
                </div>
                <div className="ob-help">
                  <div className="flex items-center gap-2.5">
                    <span className="av" style={{ background: "#0E8F8A" }}>TR</span>
                    <div>
                      <b className="sm text-sm2">Need a hand?</b>
                      <div className="xs text-xs2 m text-ink-3">Tom from onboarding · replies in ~2 min</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <button className="btn sm f1 flex-1 min-w-0">
                      <Icon name="msg" size={15} />
                      <span>Chat</span>
                    </button>
                    <button className="btn sm f1 flex-1 min-w-0">
                      <Icon name="cal" size={15} />
                      <span>Book a call</span>
                    </button>
                  </div>
                </div>
                <div className="ob-need">
                  <b className="sm text-sm2">What you’ll need</b>
                  <div className="flex items-center gap-2 sm text-sm2 mt-2">
                    <span className="ok-t"><Icon name="checkc" size={16} /></span>
                    {"Business & tax ID"}
                  </div>
                  <div className="flex items-center gap-2 sm text-sm2 mt-2">
                    <span className="ok-t"><Icon name="checkc" size={16} /></span>
                    Menu (PDF, photo or CSV)
                  </div>
                  <div className="flex items-center gap-2 sm text-sm2 mt-2">
                    <span className="ok-t"><Icon name="checkc" size={16} /></span>
                    Bank details for payouts
                  </div>
                  <div className="flex items-center gap-2 sm text-sm2 mt-2">
                    <span className="m text-ink-3"><Icon name="dot" size={16} /></span>
                    Logo (optional)
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

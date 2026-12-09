/* Merchant onboarding · Menu item editor
   Converted from the HTML design (assets/js/screens/onboarding.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function MenuItemEditor() {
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
                <b>78%</b>
              </div>
              <div className="bar2"><i style={{ width: "78%" }} /></div>
              <div className="xs text-xs2 mt-2" style={{ opacity: ".7" }}>Step 14 of 18 · about 4 min left</div>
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
              <Act as="a" go="/onboarding/menu-item-editor" className="ob-step on">
                <span className="dot2">14</span>
                <span className="lb">Menu item editor</span>
              </Act>
              <div className="ob-grp">Brand</div>
              <Act as="a" go="/onboarding/branding-logo" className="ob-step">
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
                <span className="hide-m">Menu</span>
                <span className="hide-m"><Icon name="chevR" size={12} /></span>
                <b style={{ color: "var(--ink)" }}>Menu item editor</b>
              </div>
              <div className="ob-mprog only-m"><i style={{ width: "78%" }} /></div>
              <div className="ml-auto flex items-center gap-2">
                <span className="badge ok hide-m">Saved just now</span>
                <button className="btn ghost sm"><span>{"Save & exit"}</span></button>
                <button className="ibtn"><Icon name="help" size={19} /></button>
              </div>
            </header>
            <div className="ob-body">
              <div className="ob-center">
                <div className="ob-kick">
                  <span>Step 14</span>
                  Menu
                </div>
                <h1 className="ob-title">Review your items</h1>
                <p className="ob-sub">38 items imported — check prices and add photos.</p>
                <div className="ob-card">
                  <div className="mrow">
                    <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "26px" }}>
                      <img src="/img/themes/italian/d4.jpg" alt="Truffle Mushroom Risotto" loading="lazy" />
                    </div>
                    <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                      <input className="inp sm b font-b" defaultValue="Truffle Mushroom Risotto" />
                      <div className="flex items-center gap-1.5 mt6"><span className="tag">Mains</span></div>
                    </div>
                    <div style={{ width: "100px" }}>
                      <div className="inp-g">
                        <span className="pre">$</span>
                        <input className="inp" placeholder="" defaultValue="18.50" />
                      </div>
                    </div>
                  </div>
                  <div className="mrow">
                    <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "26px" }}>
                      <img src="/img/themes/burger/d1.jpg" alt="Smash Burger Deluxe" loading="lazy" />
                    </div>
                    <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                      <input className="inp sm b font-b" defaultValue="Smash Burger Deluxe" />
                      <div className="flex items-center gap-1.5 mt6"><span className="tag">Mains</span></div>
                    </div>
                    <div style={{ width: "100px" }}>
                      <div className="inp-g">
                        <span className="pre">$</span>
                        <input className="inp" placeholder="" defaultValue="14.00" />
                      </div>
                    </div>
                  </div>
                  <div className="mrow">
                    <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "26px" }}>
                      <img src="/img/themes/italian/d1.jpg" alt="Wood-fired Margherita" loading="lazy" />
                    </div>
                    <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                      <input className="inp sm b font-b" defaultValue="Wood-fired Margherita" />
                      <div className="flex items-center gap-1.5 mt6">
                        <span className="tag">Pizza</span>
                        <span className="badge warn nd">Missing photo</span>
                      </div>
                    </div>
                    <div style={{ width: "100px" }}>
                      <div className="inp-g">
                        <span className="pre">$</span>
                        <input className="inp" placeholder="" defaultValue="13.50" />
                      </div>
                    </div>
                  </div>
                  <div className="mrow">
                    <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "26px" }}>
                      <img src="/img/themes/indian/d1.jpg" alt="Butter Chicken Bowl" loading="lazy" />
                    </div>
                    <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                      <input className="inp sm b font-b" defaultValue="Butter Chicken Bowl" />
                      <div className="flex items-center gap-1.5 mt6"><span className="tag">Bowls</span></div>
                    </div>
                    <div style={{ width: "100px" }}>
                      <div className="inp-g">
                        <span className="pre">$</span>
                        <input className="inp" placeholder="" defaultValue="16.00" />
                      </div>
                    </div>
                  </div>
                  <div className="mrow">
                    <div className="ph has-img" style={{ width: "56px", height: "56px", fontSize: "26px" }}>
                      <img src="/img/themes/healthy/d5.jpg" alt="Salmon Poke Bowl" loading="lazy" />
                    </div>
                    <div className="f1 flex-1 min-w-0" style={{ minWidth: "0" }}>
                      <input className="inp sm b font-b" defaultValue="Salmon Poke Bowl" />
                      <div className="flex items-center gap-1.5 mt6">
                        <span className="tag">Bowls</span>
                        <span className="badge bad nd">Price?</span>
                      </div>
                    </div>
                    <div style={{ width: "100px" }}>
                      <div className="inp-g">
                        <span className="pre">$</span>
                        <input className="inp" placeholder="" defaultValue="" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <button className="btn sm">
                      <Icon name="plus" size={15} />
                      <span>Add item</span>
                    </button>
                    <span className="sm text-sm2 m text-ink-3">Showing 5 of 38</span>
                  </div>
                </div>
                <div className="ob-nav">
                  <Act as="button" go="/onboarding/menu-import" className="btn ghost lg">
                    <Icon name="arrowL" size={17} />
                    <span>Back</span>
                  </Act>
                  <div className="flex items-center gap-3">
                    <Act as="a" go="/onboarding/branding-logo" className="sm text-sm2 m text-ink-3" style={{ cursor: "pointer" }}>
                      Skip for now
                    </Act>
                    <Act as="button" go="/onboarding/branding-logo" className="btn primary lg">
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

/* Marketing website · Pricing
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act, Choice } from "@/components/admin/runtime";

export default function Pricing() {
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
                <Act as="a" go="/marketing/pricing" className="on">Pricing</Act>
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
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">Pricing</span>
                  <h2 className="display sec-t mt-4">Simple plans that grow with you</h2>
                  <p className="lead mt-4">
                    Start free for 14 days. Switch or cancel anytime. Prices shown in USD — local currency at checkout.
                  </p>
                </div>
                <div className="flex items-center justify-center mb-6">
                  <Choice as="div" item=":scope>button" className="seg" role="tablist">
                    <button role="tab">Monthly</button>
                    <button className="on" role="tab">Yearly · save 20%</button>
                  </Choice>
                </div>
                <div className="grid gap-4 grid-cols-4 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card price-card">
                    <span style={{ height: "22px" }} />
                    <div>
                      <div className="lg text-[18px] b font-b">Starter</div>
                      <div className="sm text-sm2 m text-ink-3">Launch your branded ordering site</div>
                    </div>
                    <div className="amt">
                      $39
                      <span className="text-md2 m text-ink-3" style={{ fontWeight: "500" }}>/mo</span>
                    </div>
                    <div className="xs text-xs2 m text-ink-3" style={{ marginTop: "-10px" }}>billed yearly · $49 monthly</div>
                    <Act as="button" go="/onboarding" className="btn btn-block lg"><span>Start free trial</span></Act>
                    <div className="flex flex-col gap-2.5">
                      <div className="tick">
                        <Icon name="check" size={16} />
                        1 location
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"Branded website & QR menu"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"Online ordering & payments"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Basic reports
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Email support
                      </div>
                    </div>
                  </div>
                  <div className="card price-card pop">
                    <span className="badge pri nd" style={{ alignSelf: "flex-start" }}>Most popular</span>
                    <div>
                      <div className="lg text-[18px] b font-b">Growth</div>
                      <div className="sm text-sm2 m text-ink-3">{"Run front & back of house"}</div>
                    </div>
                    <div className="amt">
                      $159
                      <span className="text-md2 m text-ink-3" style={{ fontWeight: "500" }}>/mo</span>
                    </div>
                    <div className="xs text-xs2 m text-ink-3" style={{ marginTop: "-10px" }}>billed yearly · $199 monthly</div>
                    <Act as="button" go="/onboarding" className="btn primary btn-block lg"><span>Start free trial</span></Act>
                    <div className="flex flex-col gap-2.5">
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Everything in Starter
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"POS & Kitchen Display"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"Promotions & coupons"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"CRM & loyalty"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Advanced analytics
                      </div>
                    </div>
                  </div>
                  <div className="card price-card">
                    <span style={{ height: "22px" }} />
                    <div>
                      <div className="lg text-[18px] b font-b">Professional</div>
                      <div className="sm text-sm2 m text-ink-3">Scale across locations</div>
                    </div>
                    <div className="amt">
                      $399
                      <span className="text-md2 m text-ink-3" style={{ fontWeight: "500" }}>/mo</span>
                    </div>
                    <div className="xs text-xs2 m text-ink-3" style={{ marginTop: "-10px" }}>billed yearly · $499 monthly</div>
                    <Act as="button" go="/onboarding" className="btn btn-block lg"><span>Start free trial</span></Act>
                    <div className="flex flex-col gap-2.5">
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Everything in Growth
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Multi-location (up to 10)
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"Inventory & recipes"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Delivery integrations
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Priority support
                      </div>
                    </div>
                  </div>
                  <div className="card price-card">
                    <span style={{ height: "22px" }} />
                    <div>
                      <div className="lg text-[18px] b font-b">Enterprise</div>
                      <div className="sm text-sm2 m text-ink-3">{"For chains & franchises"}</div>
                    </div>
                    <div className="amt">
                      Custom
                      <span className="text-md2 m text-ink-3" style={{ fontWeight: "500" }} />
                    </div>
                    <div className="xs text-xs2 m text-ink-3" style={{ marginTop: "-10px" }}>Annual contract</div>
                    <Act as="button" go="/marketing/contact-sales" className="btn btn-block lg"><span>Contact sales</span></Act>
                    <div className="flex flex-col gap-2.5">
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Everything in Professional
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"SSO & SCIM"}
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Custom SLA
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        Dedicated infrastructure
                      </div>
                      <div className="tick">
                        <Icon name="check" size={16} />
                        {"Full API & webhooks"}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-6">
                  <Act as="button" go="/marketing/plan-comparison" className="btn ghost">
                    <Icon name="arrowR" size={17} />
                    <span>Compare all features</span>
                  </Act>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <h3 className="lg text-[18px] mb-4">Add-ons</h3>
                <div className="grid gap-4 grid-cols-3 tab:grid-cols-2 mob:grid-cols-1">
                  <div className="card">
                    <div className="card-b flex items-center gap-3">
                      <span className="sq lg"><Icon name="phone" size={22} /></span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="b font-b">White-label mobile app</div>
                        <div className="sm text-sm2 m text-ink-3">{"Your own iOS & Android app"}</div>
                      </div>
                      <b>$149/mo</b>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b flex items-center gap-3">
                      <span className="sq lg"><Icon name="truck" size={22} /></span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="b font-b">Delivery integrations</div>
                        <div className="sm text-sm2 m text-ink-3">{"Uber Eats, DoorDash & Direct"}</div>
                      </div>
                      <b>$49/mo</b>
                    </div>
                  </div>
                  <div className="card">
                    <div className="card-b flex items-center gap-3">
                      <span className="sq lg"><Icon name="users" size={22} /></span>
                      <div className="f1 flex-1 min-w-0">
                        <div className="b font-b">Advanced CRM</div>
                        <div className="sm text-sm2 m text-ink-3">{"Automations & attribution"}</div>
                      </div>
                      <b>$39/mo</b>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec pt0">
              <div className="site-in">
                <h3 className="lg text-[18px] mb-4">Pricing FAQ</h3>
                <details className="card mb-2" open>
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>Do you take a commission on orders?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    No. Direct orders are commission-free. Standard payment processing fees from your provider apply.
                  </div>
                </details>
                <details className="card mb-2">
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>Can I change plans later?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    Yes — upgrades apply immediately with proration; downgrades apply at the next renewal.
                  </div>
                </details>
                <details className="card mb-2">
                  <summary className="card-b b font-b" style={{ cursor: "pointer" }}>What happens after the trial?</summary>
                  <div className="card-b m text-ink-3" style={{ paddingTop: "0" }}>
                    Choose a plan to continue. If you don’t, your account becomes read-only and data is kept for 90 days.
                  </div>
                </details>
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

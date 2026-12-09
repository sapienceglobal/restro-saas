/* Marketing website · Plan comparison
   Converted from the HTML design (assets/js/screens/marketing.js) by scripts/convert-app.mjs. */
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Act } from "@/components/admin/runtime";

export default function PlanComparison() {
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
                <div className="text-center" style={{ maxWidth: "720px", margin: "0 auto 40px" }}>
                  <span className="eyebrow">Compare plans</span>
                  <h2 className="display sec-t mt-4">Find the right fit</h2>
                </div>
                <div className="card">
                  <div className="tbl-wrap">
                    <table className="tbl">
                      <thead>
                        <tr>
                          <th style={{ minWidth: "220px" }} />
                          <th className="text-center" style={{ fontSize: "13px", color: "var(--ink)" }}>
                            Starter
                            <div className="m text-ink-3" style={{ textTransform: "none", fontWeight: "500" }}>$39/mo</div>
                          </th>
                          <th className="text-center" style={{ fontSize: "13px", color: "var(--ink)" }}>
                            Growth
                            <div className="m text-ink-3" style={{ textTransform: "none", fontWeight: "500" }}>$159/mo</div>
                          </th>
                          <th className="text-center" style={{ fontSize: "13px", color: "var(--ink)" }}>
                            Professional
                            <div className="m text-ink-3" style={{ textTransform: "none", fontWeight: "500" }}>$399/mo</div>
                          </th>
                          <th className="text-center" style={{ fontSize: "13px", color: "var(--ink)" }}>
                            Enterprise
                            <div className="m text-ink-3" style={{ textTransform: "none", fontWeight: "500" }}>Custom</div>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr><td colSpan="5" className="b font-b" style={{ background: "var(--surface-2)" }}>Ordering</td></tr>
                        <tr>
                          <td>{"Branded website & QR menu"}</td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>{"Online ordering & payments"}</td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>Scheduled orders</td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>QR table ordering</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr><td colSpan="5" className="b font-b" style={{ background: "var(--surface-2)" }}>Operations</td></tr>
                        <tr>
                          <td>POS registers</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">3</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">10</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">∞</span></td>
                        </tr>
                        <tr>
                          <td>Kitchen display</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>Delivery dispatch</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>{"Inventory & recipes"}</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr><td colSpan="5" className="b font-b" style={{ background: "var(--surface-2)" }}>Growth</td></tr>
                        <tr>
                          <td>{"Coupons & promotions"}</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>{"Loyalty & CRM"}</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>Campaigns</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">Basic</span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr><td colSpan="5" className="b font-b" style={{ background: "var(--surface-2)" }}>{"Scale & security"}</td></tr>
                        <tr>
                          <td>Locations</td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">1</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">3</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">10</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">∞</span></td>
                        </tr>
                        <tr>
                          <td>Staff seats</td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">5</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">25</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">75</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">∞</span></td>
                        </tr>
                        <tr>
                          <td>SSO / SCIM</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>{"API & webhooks"}</td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="m text-ink-3"><Icon name="minus" size={18} /></span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">Limited</span></td>
                          <td className="text-center"><span className="pri-t"><Icon name="checkc" size={20} /></span></td>
                        </tr>
                        <tr>
                          <td>Support</td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">Email</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">Chat</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">Priority</span></td>
                          <td className="text-center"><span className="sm text-sm2 b font-b">Dedicated + SLA</span></td>
                        </tr>
                        <tr>
                          <td />
                          <td className="text-center"><button className="btn sm"><span>Start trial</span></button></td>
                          <td className="text-center"><button className="btn primary sm"><span>Start trial</span></button></td>
                          <td className="text-center"><button className="btn sm"><span>Start trial</span></button></td>
                          <td className="text-center"><button className="btn sm"><span>Contact</span></button></td>
                        </tr>
                      </tbody>
                    </table>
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

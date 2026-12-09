"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getMerchantSession, orderAPI, platformAPI } from "@/lib/api";

export default function DashboardLive() {
  const [session, setSession] = useState(null);
  const [store, setStore] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const [storeRes, ordersRes] = await Promise.all([
        platformAPI.getMyStore().catch(() => ({ data: null })),
        orderAPI.getMerchantOrders().catch(() => ({ data: [] })),
      ]);
      setStore(storeRes?.data || null);
      setRecentOrders(Array.isArray(ordersRes?.data) ? ordersRes.data.slice(0, 6) : []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    loadDashboard();
  }, []);

  if (!session) {
    return (
      <div className="card">
        <div className="empty">
          <div className="eic"><Icon name="store" size={26} /></div>
          <h1>Merchant Admin Portal</h1>
          <p>Sign in with your restaurant owner account or launch a new restaurant to manage live menus, themes, and orders.</p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link href="/merchant-login" className="btn primary lg">Merchant Login</Link>
            <Link href="/launch" className="btn lg">Launch New Restaurant</Link>
          </div>
        </div>
      </div>
    );
  }

  const tenant = store?.tenant;
  const stats = store?.stats || { categoriesCount: 0, itemsCount: 0, ordersCount: 0, revenue: 0 };
  const aov = Number(stats.ordersCount) > 0 ? Number(stats.revenue || 0) / Number(stats.ordersCount) : 0;

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <div className="crumbs">
            <span>{session.tenantId}</span>
            <Icon name="chevR" size={12} />
            <b>Overview</b>
          </div>
          <h1>{tenant?.name || session.name || "Merchant Dashboard"}</h1>
          <div className="sub">
            Isolated DB: <code>{tenant?.dbName || `sapience_tenant_${session.tenantId}`}</code> · Plan:{" "}
            <b className="uppercase">{tenant?.plan || "growth"}</b> ({tenant?.subscriptionStatus || "active"})
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button type="button" className="btn" onClick={loadDashboard}>
            <Icon name="refresh" size={16} /> Refresh
          </button>
          <Link href="/merchant-admin/store-theme-editor" className="btn">
            <Icon name="palette" size={16} /> Theme Editor
          </Link>
          <Link href={`/site/${session.tenantId}/homepage`} target="_blank" className="btn primary">
            <Icon name="globe" size={16} /> Open Live Storefront
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="kpis mb-6">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="card kpi">
              <div className="sk" style={{ height: "14px", width: "55%" }} />
              <div className="sk mt-3" style={{ height: "28px", width: "70%" }} />
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="kpis mb-6">
            <div className="card kpi">
              <div className="l">Gross Revenue <span className="sq"><Icon name="wallet" size={17} /></span></div>
              <div className="v">${Number(stats.revenue || 0).toFixed(2)}</div>
              <div className="d"><span>Direct &amp; POS orders</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Total Orders <span className="sq"><Icon name="bag" size={17} /></span></div>
              <div className="v">{stats.ordersCount || 0}</div>
              <div className="d"><span className="m text-ink-3">Synced across channels</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Avg Order Value <span className="sq"><Icon name="receipt" size={17} /></span></div>
              <div className="v">${aov.toFixed(2)}</div>
              <div className="d"><span className="m text-ink-3">Per completed ticket</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Live Menu Items <span className="sq"><Icon name="book" size={17} /></span></div>
              <div className="v">{stats.itemsCount || 0}</div>
              <div className="d"><span className="m text-ink-3">{stats.categoriesCount || 0} categories</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Active Theme <span className="sq"><Icon name="palette" size={17} /></span></div>
              <div className="v capitalize" style={{ fontSize: "21px" }}>{tenant?.themeConfig?.themeId || "masala"}</div>
              <div className="d"><span className="m text-ink-3">{tenant?.customDomain || `${session.tenantId}`}</span></div>
            </div>
          </div>

          <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] tab:grid-cols-1 gap-4 mb-6">
            <div className="card">
              <div className="card-h">
                <h3>Recent Live Orders</h3>
                <Link href="/merchant-admin/order-inbox" className="btn sm">View Order Inbox</Link>
              </div>
              {recentOrders.length === 0 ? (
                <div className="empty">
                  <div className="eic"><Icon name="bag" size={24} /></div>
                  <h3>No orders yet</h3>
                  <p>Place a test order from your live storefront or open the Cloud POS terminal to see live tickets arrive here.</p>
                  <div className="flex justify-center gap-2 flex-wrap">
                    <Link href={`/site/${session.tenantId}/menu-landing`} target="_blank" className="btn sm primary">Open Menu</Link>
                    <Link href="/pos/pos-order-builder" className="btn sm">Open POS</Link>
                  </div>
                </div>
              ) : (
                <div className="tbl-wrap mt-2">
                  <table className="tbl compact">
                    <thead>
                      <tr>
                        <th>Order</th>
                        <th>Customer</th>
                        <th>Channel</th>
                        <th>Status</th>
                        <th className="num">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map((o) => (
                        <tr key={o._id}>
                          <td><b>#{o.orderNumber || o._id.slice(-6)}</b></td>
                          <td>{o.customerName || "Guest"}</td>
                          <td className="capitalize">{o.orderSource || "web"} · {o.orderType}</td>
                          <td>
                            <span className={`badge ${o.status === "cancelled" ? "bad" : "ok"} capitalize`}>{o.status}</span>
                          </td>
                          <td className="num"><b>${Number(o.total || 0).toFixed(2)}</b></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="card">
              <div className="card-h"><h3>Quick Storefront &amp; Domain</h3></div>
              <div className="card-b space-y-3 text-sm2">
                <div className="srow">
                  <span className="sq"><Icon name="globe" size={17} /></span>
                  <div className="flex-1 min-w-0">
                    <div className="t">Live Storefront URL</div>
                    <div className="d truncate">/site/{session.tenantId}/homepage</div>
                  </div>
                  <Link href={`/site/${session.tenantId}/homepage`} target="_blank" className="btn sm">Open</Link>
                </div>
                <div className="srow">
                  <span className="sq info"><Icon name="link" size={17} /></span>
                  <div className="flex-1 min-w-0">
                    <div className="t">Custom Domain</div>
                    <div className="d truncate">{tenant?.customDomain || "Not linked yet"}</div>
                  </div>
                  <Link href="/merchant-admin/domains-ssl" className="btn sm">Configure</Link>
                </div>
                <div className="srow">
                  <span className="sq ok"><Icon name="shield" size={17} /></span>
                  <div className="flex-1 min-w-0">
                    <div className="t">Security &amp; 2FA</div>
                    <div className="d">Authenticator setup &amp; session logs</div>
                  </div>
                  <Link href="/merchant-admin/security-audit" className="btn sm">Manage</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 tab:grid-cols-2 mob:grid-cols-1 gap-4">
            {[
              ["/merchant-admin/order-inbox", "bag", "Live Order Inbox", "Accept, track & manage customer orders in real time."],
              ["/merchant-admin/menu-items", "book", "Menu & Categories", "Add, edit, toggle availability & price modifiers."],
              ["/merchant-admin/store-theme-editor", "palette", "30-Theme Editor", "Switch templates, colors & custom headlines."],
              ["/pos/pos-order-builder", "monitor", "Cloud POS", "Counter & dine-in register synced to KDS."],
              ["/kds/kds-station-queue", "flame", "Kitchen Display (KDS)", "Bump & recall live preparation tickets."],
              ["/merchant-admin/table-map", "table", "Tables & QR Ordering", "Manage seating capacity & print QR menus."],
              ["/merchant-admin/reservations", "cal", "Bookings & Catering", "Review table reservations & catering quotes."],
              ["/merchant-admin/customers", "users", "Customer CRM & Offers", "Loyalty, referrals & promo discount codes."],
            ].map(([href, ic, title, desc]) => (
              <Link key={href} href={href} className="card hover text-ink">
                <div className="card-b">
                  <span className="sq"><Icon name={ic} size={18} /></span>
                  <h3 className="mt-3 text-md2 font-b">{title}</h3>
                  <p className="text-sm2 text-ink-3 mt-1">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </>
  );
}

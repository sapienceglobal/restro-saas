"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getMerchantSession, platformAPI, setMerchantSession } from "@/lib/api";

export default function DashboardLive() {
  const [session, setSession] = useState(null);
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    platformAPI
      .getMyStore()
      .then((res) => setStore(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <h1 className="text-[24px] font-bold">Merchant Admin Portal</h1>
          <p className="text-ink-3 mt-2">Sign in with your restaurant owner account or launch a new restaurant to manage live menus, themes, and orders.</p>
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <Link href="/merchant-login" className="btn primary lg">Merchant Login</Link>
            <Link href="/launch" className="btn lg">Launch New Restaurant</Link>
          </div>
        </div>
      </div>
    );
  }

  const tenant = store?.tenant;
  const stats = store?.stats || { categoriesCount: 0, itemsCount: 0, ordersCount: 0, revenue: 0 };

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>{tenant?.name || session.name || "Merchant Dashboard"}</h1>
          <div className="sub">
            Isolated DB: <code>{tenant?.dbName || `sapience_tenant_${session.tenantId}`}</code> · Plan:{" "}
            <b className="uppercase">{tenant?.plan || "growth"}</b> ({tenant?.subscriptionStatus || "active"})
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Link href={`/site/${session.tenantId}/homepage`} target="_blank" className="btn primary">
            <Icon name="globe" size={16} /> Open Live Storefront
          </Link>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setMerchantSession(null);
              setSession(null);
            }}
          >
            <Icon name="logout" size={16} /> Sign out
          </button>
        </div>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Loading store metrics…</div></div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-6">
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Total Orders</div><div className="text-[26px] font-bold mt-1">{stats.ordersCount}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Gross Revenue</div><div className="text-[26px] font-bold mt-1">${Number(stats.revenue || 0).toFixed(2)}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Menu Items</div><div className="text-[26px] font-bold mt-1">{stats.itemsCount}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Active Theme</div><div className="text-[26px] font-bold mt-1 capitalize">{tenant?.themeConfig?.themeId || "masala"}</div></div></div>
          </div>

          <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
            <Link href="/merchant-admin/order-inbox" className="card hov text-ink">
              <div className="card-b">
                <Icon name="bag" size={22} />
                <h3 className="mt-3">Live Order Inbox</h3>
                <p className="text-sm2 text-ink-3 mt-1">Accept incoming customer orders and update kitchen status.</p>
              </div>
            </Link>
            <Link href="/merchant-admin/menu-items" className="card hov text-ink">
              <div className="card-b">
                <Icon name="book" size={22} />
                <h3 className="mt-3">Manage Menu &amp; Categories</h3>
                <p className="text-sm2 text-ink-3 mt-1">Add dishes, update prices, or mark items unavailable.</p>
              </div>
            </Link>
            <Link href="/merchant-admin/store-theme-editor" className="card hov text-ink">
              <div className="card-b">
                <Icon name="palette" size={22} />
                <h3 className="mt-3">30-Theme Store Editor</h3>
                <p className="text-sm2 text-ink-3 mt-1">Switch templates, customize colors, and configure your custom domain.</p>
              </div>
            </Link>
          </div>
        </>
      )}
    </>
  );
}

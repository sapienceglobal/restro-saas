"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { analyticsAPI, getMerchantSession, platformAPI } from "@/lib/api";

export default function SalesAnalyticsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [days, setDays] = useState(30);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAnalytics = async (d, activeSession = session) => {
    setLoading(true);
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || activeSession?.restaurantId;
      const res = await analyticsAPI.getSales(restId, d);
      setData(res.data);
    } catch (err) {
      toast?.(err.message || "Failed to load analytics");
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
    loadAnalytics(days, s);
  }, [days]);

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <h3>Merchant Login Required</h3>
          <Link href="/merchant-login" className="btn primary mt-4">Merchant Login</Link>
        </div>
      </div>
    );
  }

  const summary = data?.summary || {};
  const topItems = data?.topItems || data?.popularItems || [];
  const breakdown = data?.salesByChannel || data?.ordersByType || [];

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Sales &amp; Item Performance</h1>
          <div className="sub">Live analytics from isolated tenant DB <code>{session.tenantId}</code></div>
        </div>
        <div className="chips">
          {[7, 30, 90].map((d) => (
            <button key={d} type="button" className={`chip ${days === d ? "on" : ""}`} onClick={() => setDays(d)}>
              Last {d} days
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Loading analytics…</div></div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-6">
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Gross Revenue</div><div className="text-[26px] font-bold mt-1">${Number(summary.totalRevenue || 0).toFixed(2)}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Total Orders</div><div className="text-[26px] font-bold mt-1">{summary.totalOrders || 0}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Avg Order Value</div><div className="text-[26px] font-bold mt-1">${Number(summary.aov ?? summary.averageOrderValue ?? 0).toFixed(2)}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Bookings / Catering</div><div className="text-[26px] font-bold mt-1">{summary.reservationsCount || 0} / {summary.cateringCount || 0}</div></div></div>
          </div>

          <div className="grid grid-cols-2 gap-4 tab:grid-cols-1">
            <div className="card">
              <div className="card-h"><h3>Top Selling Dishes</h3></div>
              {topItems.length === 0 ? (
                <div className="card-b text-sm2 text-ink-3">No item sales in this period yet.</div>
              ) : (
                <div className="tbl-wrap">
                  <table className="tbl">
                    <thead><tr><th>Dish</th><th className="num">Qty Sold</th><th className="num">Revenue</th></tr></thead>
                    <tbody>
                      {topItems.map((it, idx) => (
                        <tr key={it._id || it.name || idx}>
                          <td><b>{it.name || it._id}</b></td>
                          <td className="num">{it.quantitySold ?? it.totalQuantity ?? it.count ?? 0}</td>
                          <td className="num">${Number(it.revenueGenerated ?? it.totalRevenue ?? it.revenue ?? 0).toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="card">
              <div className="card-h"><h3>Orders by Channel / Type</h3></div>
              {breakdown.length === 0 ? (
                <div className="card-b text-sm2 text-ink-3">No order breakdown data yet.</div>
              ) : (
                <div className="card-b flex flex-col gap-2">
                  {breakdown.map((b, idx) => (
                    <div key={b._id || idx} className="srow">
                      <Icon name="bag" size={16} />
                      <b className="capitalize flex-1">{b._id || "other"}</b>
                      <span>{b.count} orders · ${Number(b.revenue || 0).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}

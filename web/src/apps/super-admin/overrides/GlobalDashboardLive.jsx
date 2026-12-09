"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI, setMerchantSession, setSuperSession } from "@/lib/api";

export default function GlobalDashboardLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await platformAPI.superOverview();
      setOverview(res.data);
    } catch (err) {
      toast?.(err.message || "Failed to load Control Plane overview");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getSuperSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    load();
  }, []);

  const handleImpersonate = async (tenantId) => {
    try {
      const res = await platformAPI.superImpersonate(tenantId);
      const d = res.data;
      setMerchantSession({
        token: d.token,
        user: d.user,
        tenantId: d.tenant.tenantId,
        restaurantId: d.tenant.restaurantId,
        name: d.tenant.name,
      });
      toast?.(`Impersonating ${d.tenant.name}`);
      router.push("/merchant-admin/dashboard");
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <h1 className="text-[24px] font-bold">Sapience Platform Super Admin</h1>
          <p className="text-ink-3 mt-2">Sign in with your Control Plane administrator account to manage all restaurant tenants, domains, and billing.</p>
          <div className="mt-6">
            <Link href="/super-admin-login" className="btn primary lg">Super Admin Login</Link>
          </div>
        </div>
      </div>
    );
  }

  const s = overview?.summary || {};
  const recent = overview?.recentTenants || [];
  const orderStatsMap = new Map((overview?.tenantOrderStats || []).map((x) => [x.tenantId, x]));

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Control Plane · Global Dashboard</h1>
          <div className="sub">Live multi-tenant telemetry across all isolated restaurant databases</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Link href="/super-admin/tenant-directory" className="btn primary">
            <Icon name="building" size={16} /> Manage Tenants
          </Link>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setSuperSession(null);
              setSession(null);
            }}
          >
            <Icon name="logout" size={16} /> Sign out
          </button>
        </div>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Loading platform metrics…</div></div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-6">
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Total Tenants</div><div className="text-[28px] font-bold mt-1">{s.totalTenants || 0}</div><div className="text-xs2 text-ink-3 mt-1">{s.activeTenants || 0} active · {s.trialTenants || 0} trial</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Platform MRR</div><div className="text-[28px] font-bold mt-1">${Number(s.mrr || 0).toLocaleString()}</div><div className="text-xs2 text-ink-3 mt-1">ARR ${Number(s.arr || 0).toLocaleString()}</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Cross-Tenant Orders</div><div className="text-[28px] font-bold mt-1">{s.totalOrders || 0}</div><div className="text-xs2 text-ink-3 mt-1">Across isolated DBs</div></div></div>
            <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Platform GMV</div><div className="text-[28px] font-bold mt-1">${Number(s.totalGmv || 0).toFixed(2)}</div><div className="text-xs2 text-ink-3 mt-1">Suspended: {s.suspendedTenants || 0}</div></div></div>
          </div>

          <div className="card">
            <div className="card-h">
              <h3>Recent Restaurant Tenants</h3>
              <Link href="/super-admin/tenant-directory" className="btn sm">View All</Link>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Restaurant</th>
                    <th>Subdomain / DB</th>
                    <th>Theme</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th className="num">Orders</th>
                    <th className="num">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((t) => {
                    const st = orderStatsMap.get(t.tenantId) || { orders: 0, gmv: 0 };
                    return (
                      <tr key={t.tenantId}>
                        <td>
                          <b>{t.name}</b>
                          <div className="text-xs2 text-ink-3">{t.ownerEmail}</div>
                        </td>
                        <td>
                          <code>{t.subdomain}.localhost:3000</code>
                          <div className="text-xs2 text-ink-3">{t.dbName}</div>
                        </td>
                        <td className="capitalize">{t.themeConfig?.themeId || "masala"}</td>
                        <td className="capitalize">{t.plan} (${t.mrr}/mo)</td>
                        <td><span className={`badge ${t.subscriptionStatus === "suspended" ? "bad" : "ok"}`}>{t.subscriptionStatus}</span></td>
                        <td className="num">{st.orders} (${st.gmv})</td>
                        <td className="num">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/site/${t.tenantId}/homepage`} target="_blank" className="btn sm">Live Site</Link>
                            <button type="button" className="btn sm primary" onClick={() => handleImpersonate(t.tenantId)}>
                              Impersonate
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </>
  );
}

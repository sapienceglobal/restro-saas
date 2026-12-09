"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI, setMerchantSession } from "@/lib/api";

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
        <div className="empty">
          <div className="eic"><Icon name="shield" size={26} /></div>
          <h1>Sapience Platform Super Admin</h1>
          <p>Sign in with your Control Plane administrator account to manage all restaurant tenants, domains, and billing.</p>
          <Link href="/super-admin-login" className="btn primary lg">Super Admin Login</Link>
        </div>
      </div>
    );
  }

  const s = overview?.summary || {};
  const recent = overview?.recentTenants || [];
  const orderStatsMap = new Map((overview?.tenantOrderStats || []).map((x) => [x.tenantId, x]));
  const totalTenantsCount = Math.max(1, Number(s.totalTenants || recent.length || 1));
  const planCounts = recent.reduce(
    (acc, t) => {
      const p = t.plan || "growth";
      acc[p] = (acc[p] || 0) + 1;
      return acc;
    },
    { starter: 0, growth: 0, enterprise: 0 }
  );

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <div className="crumbs">
            <span>Control Plane</span>
            <Icon name="chevR" size={12} />
            <b>Global Telemetry</b>
          </div>
          <h1>Control Plane · Global Dashboard</h1>
          <div className="sub">Live multi-tenant telemetry across all isolated restaurant databases</div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button type="button" className="btn" onClick={load}>
            <Icon name="refresh" size={16} /> Refresh
          </button>
          <Link href="/super-admin/theme-catalog" className="btn">
            <Icon name="palette" size={16} /> Theme Catalog
          </Link>
          <Link href="/super-admin/tenant-directory" className="btn primary">
            <Icon name="building" size={16} /> Manage Tenants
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
              <div className="l">Platform MRR <span className="sq"><Icon name="wallet" size={17} /></span></div>
              <div className="v">${Number(s.mrr || 0).toLocaleString()}</div>
              <div className="d"><span>Monthly recurring SaaS</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Annual Run Rate <span className="sq"><Icon name="trend" size={17} /></span></div>
              <div className="v">${Number(s.arr || 0).toLocaleString()}</div>
              <div className="d"><span className="m text-ink-3">Projected ARR</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Total Tenants <span className="sq"><Icon name="building" size={17} /></span></div>
              <div className="v">{s.totalTenants || 0}</div>
              <div className="d"><span className="m text-ink-3">{s.activeTenants || 0} active · {s.trialTenants || 0} trial</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Cross-Tenant Orders <span className="sq"><Icon name="bag" size={17} /></span></div>
              <div className="v">{s.totalOrders || 0}</div>
              <div className="d"><span className="m text-ink-3">Across isolated DBs</span></div>
            </div>
            <div className="card kpi">
              <div className="l">Platform GMV <span className="sq"><Icon name="chart" size={17} /></span></div>
              <div className="v">${Number(s.totalGmv || 0).toFixed(2)}</div>
              <div className="d"><span className="m text-ink-3">Suspended: {s.suspendedTenants || 0}</span></div>
            </div>
          </div>

          <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,1fr)] tab:grid-cols-1 gap-4 mb-6">
            <div className="card">
              <div className="card-h">
                <h3>Restaurant Tenant Fleet</h3>
                <Link href="/super-admin/tenant-directory" className="btn sm">Manage All Tenants</Link>
              </div>
              {recent.length === 0 ? (
                <div className="empty">
                  <div className="eic"><Icon name="building" size={24} /></div>
                  <h3>No restaurant tenants yet</h3>
                  <p>Launch a new tenant from the Onboarding Wizard or Tenant Directory.</p>
                  <Link href="/launch" className="btn sm primary">Provision Tenant</Link>
                </div>
              ) : (
                <div className="tbl-wrap mt-2">
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th>Restaurant</th>
                        <th>Slug / Isolated DB</th>
                        <th>Theme</th>
                        <th>Plan</th>
                        <th>Status</th>
                        <th className="num">Orders / GMV</th>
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
                              <code>{t.customDomain || `/site/${t.tenantId}`}</code>
                              <div className="text-xs2 text-ink-3">{t.dbName}</div>
                            </td>
                            <td className="capitalize">{t.themeConfig?.themeId || "masala"}</td>
                            <td className="capitalize">{t.plan} (${t.mrr}/mo)</td>
                            <td>
                              <span className={`badge ${t.subscriptionStatus === "suspended" ? "bad" : "ok"}`}>
                                {t.subscriptionStatus}
                              </span>
                            </td>
                            <td className="num">{st.orders} (${Number(st.gmv || 0).toFixed(2)})</td>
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
              )}
            </div>

            <div className="card">
              <div className="card-h"><h3>Plan Distribution</h3></div>
              <div className="card-b space-y-4">
                {[
                  ["Enterprise ($199)", planCounts.enterprise, "ok"],
                  ["Growth ($79)", planCounts.growth, ""],
                  ["Starter ($39)", planCounts.starter, "warn"],
                ].map(([label, cnt, cls]) => {
                  const pct = Math.min(100, Math.round((cnt / totalTenantsCount) * 100));
                  return (
                    <div key={label} className="space-y-1.5">
                      <div className="flex justify-between text-xs2">
                        <b>{label}</b>
                        <span className="text-ink-3">{cnt} stores ({pct}%)</span>
                      </div>
                      <div className={`prog sm ${cls}`}><i style={{ width: `${pct}%` }} /></div>
                    </div>
                  );
                })}
                <div className="dvd" />
                <div className="space-y-2">
                  <Link href="/super-admin/feature-flags-entitlements" className="btn sm btn-block">Feature Entitlements Matrix</Link>
                  <Link href="/super-admin/subscription-plans" className="btn sm btn-block">Billing &amp; Invoices</Link>
                  <Link href="/super-admin/audit-logs" className="btn sm btn-block">Security &amp; Audit Logs</Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI } from "@/lib/api";

export default function SystemHealthLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [apiHealth, setApiHealth] = useState(null);
  const [scaleHealth, setScaleHealth] = useState(null);
  const [testDomain, setTestDomain] = useState("bombay-bistro.sapienceresto.local");
  const [domainResult, setDomainResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const [hRes, sRes] = await Promise.all([
        platformAPI.getBackendHealth().catch(() => null),
        platformAPI.getScaleHealth().catch(() => null),
      ]);
      setApiHealth(hRes);
      setScaleHealth(sRes?.data || null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getSuperSession();
    setSession(s);
    if (s) load();
    else setLoading(false);
  }, []);

  const verifyCaddyDomain = async (e) => {
    e.preventDefault();
    try {
      const res = await platformAPI.verifyDomainCaddy(testDomain.trim());
      setDomainResult({ ok: true, data: res });
      toast?.("Domain verified (HTTP 200 Allowed for Auto-SSL)");
    } catch (err) {
      setDomainResult({ ok: false, message: err.message || "Domain denied (HTTP 404)" });
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/super-admin-login" className="btn primary">Super Admin Login</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Platform Infrastructure &amp; Scale Health</h1>
          <div className="sub">Live MongoDB, Tenant Resolver Cache &amp; Caddy On-Demand Auto-SSL Diagnostics</div>
        </div>
        <button type="button" className="btn" onClick={load}>
          <Icon name="refresh" size={16} /> Refresh Telemetry
        </button>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Checking backend infrastructure…</div></div>
      ) : (
        <>
          <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-6">
            <div className="card">
              <div className="card-b">
                <div className="text-xs2 text-ink-3">API Server Status</div>
                <div className="text-[22px] font-bold mt-1 capitalize">{apiHealth?.status || "unknown"}</div>
                <div className="text-xs2 text-ink-3 mt-1">v{apiHealth?.version || "2.0.0"} · {apiHealth?.environment || "dev"}</div>
              </div>
            </div>
            <div className="card">
              <div className="card-b">
                <div className="text-xs2 text-ink-3">Control Plane DB</div>
                <div className="text-[22px] font-bold mt-1 capitalize">{apiHealth?.database || "unknown"}</div>
                <div className="text-xs2 text-ink-3 mt-1">Isolated per-tenant connections</div>
              </div>
            </div>
            <div className="card">
              <div className="card-b">
                <div className="text-xs2 text-ink-3">Tenant Resolver Cache</div>
                <div className="text-[22px] font-bold mt-1 uppercase">{scaleHealth?.cache?.mode || "memory"}</div>
                <div className="text-xs2 text-ink-3 mt-1">Redis URL: {scaleHealth?.cache?.redisConfigured ? "Configured" : "In-Memory Fast Mode"}</div>
              </div>
            </div>
            <div className="card">
              <div className="card-b">
                <div className="text-xs2 text-ink-3">Warmed Tenants &amp; Domains</div>
                <div className="text-[22px] font-bold mt-1">{scaleHealth?.cache?.tenantsCached ?? 0} slugs</div>
                <div className="text-xs2 text-ink-3 mt-1">{scaleHealth?.cache?.customDomainsCached ?? 0} custom domains cached</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-h"><h3>Caddy Auto-SSL Domain Validation Probe (<code>/api/platform/verify-domain-caddy</code>)</h3></div>
            <div className="card-b space-y-3">
              <form onSubmit={verifyCaddyDomain} className="flex gap-2 flex-wrap">
                <input
                  className="inp flex-1"
                  value={testDomain}
                  onChange={(e) => setTestDomain(e.target.value)}
                  placeholder="tenant.sapienceresto.local or order.restaurant.com"
                />
                <button type="submit" className="btn primary">Test Auto-SSL Ask Webhook</button>
              </form>
              {domainResult && (
                <pre className="p-3 rounded text-xs2 overflow-auto" style={{ background: "#0f172a", color: "#e2e8f0" }}>
                  {JSON.stringify(domainResult, null, 2)}
                </pre>
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}

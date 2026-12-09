"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI } from "@/lib/api";

export default function AppProvisioningLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState("");
  const [mobileConfig, setMobileConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadTenants = async () => {
    try {
      const res = await platformAPI.superListTenants();
      const list = res.data || [];
      setTenants(list);
      if (list.length > 0 && !selectedSlug) {
        setSelectedSlug(list[0].tenantId);
      }
    } catch {} finally {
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
    loadTenants();
  }, []);

  useEffect(() => {
    if (!selectedSlug) return;
    platformAPI
      .getMobileConfig(selectedSlug)
      .then((res) => setMobileConfig(res.data || null))
      .catch(() => setMobileConfig(null));
  }, [selectedSlug]);

  const toggleMobileEntitlement = async (tenant) => {
    try {
      const current = Boolean(tenant.entitlements?.mobileApp);
      await platformAPI.superUpdateTenant(tenant.tenantId, {
        entitlements: { ...tenant.entitlements, mobileApp: !current },
      });
      toast?.(`White-label Mobile App ${!current ? "enabled" : "disabled"} for ${tenant.name}`);
      loadTenants();
    } catch (err) {
      toast?.(err.message);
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

  const buildCmd = mobileConfig
    ? `.\\mobile\\scripts\\build-whitelabel-apk.ps1 -TenantId "${mobileConfig.tenantId}" -ApiBaseUrl "https://api.sapienceresto.com"`
    : "";

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>White-Label Mobile App Provisioning</h1>
          <div className="sub">Automated Flutter customer APK/AAB generator &amp; unified Merchant App registry</div>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <div className="card">
          <div className="card-h"><h3>Tenants Mobile Entitlement</h3></div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Restaurant</th>
                  <th>Bundle ID</th>
                  <th>Mobile App</th>
                  <th className="num">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4}>Loading tenants…</td></tr>
                ) : (
                  tenants.map((t) => (
                    <tr
                      key={t.tenantId}
                      style={{ cursor: "pointer", background: selectedSlug === t.tenantId ? "rgba(138,55,15,0.06)" : undefined }}
                      onClick={() => setSelectedSlug(t.tenantId)}
                    >
                      <td><b>{t.name}</b><div className="text-xs2 text-ink-3">{t.tenantId}</div></td>
                      <td><code>com.sapience.{t.tenantId.replace(/[^a-z0-9]/g, "")}</code></td>
                      <td>
                        <span className={`badge ${t.entitlements?.mobileApp ? "ok" : ""}`}>
                          {t.entitlements?.mobileApp ? "Enabled" : "Starter/Web"}
                        </span>
                      </td>
                      <td className="num" onClick={(e) => e.stopPropagation()}>
                        <button type="button" className="btn sm" onClick={() => toggleMobileEntitlement(t)}>
                          {t.entitlements?.mobileApp ? "Disable" : "Enable"}
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-h"><h3>CI/CD Build Config: {mobileConfig?.appName || selectedSlug}</h3></div>
          <div className="card-b space-y-4">
            {mobileConfig ? (
              <>
                <div className="text-sm2 space-y-1">
                  <div><b>App Name:</b> {mobileConfig.appName}</div>
                  <div><b>Android Package / iOS Bundle ID:</b> <code>{mobileConfig.bundleIdSuggestion}</code></div>
                  <div><b>Header:</b> <code>x-tenant-id: {mobileConfig.tenantId}</code></div>
                </div>

                <div className="field">
                  <label>1-Click White-Label APK Build Command</label>
                  <div className="flex gap-2">
                    <input className="inp flex-1" readOnly value={buildCmd} />
                    <button
                      type="button"
                      className="btn primary"
                      onClick={() => {
                        navigator.clipboard?.writeText(buildCmd);
                        toast?.("Build command copied");
                      }}
                    >
                      <Icon name="copy" size={15} /> Copy
                    </button>
                  </div>
                </div>

                <div>
                  <div className="text-xs2 text-ink-3 mb-1">Live Mobile Config JSON (/api/platform/mobile-config/{mobileConfig.tenantId})</div>
                  <pre className="p-3 rounded text-xs2 overflow-auto" style={{ background: "#0f172a", color: "#e2e8f0", maxHeight: "220px" }}>
                    {JSON.stringify(mobileConfig, null, 2)}
                  </pre>
                </div>
              </>
            ) : (
              <div className="text-ink-3">Select a tenant to inspect white-label build manifest.</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

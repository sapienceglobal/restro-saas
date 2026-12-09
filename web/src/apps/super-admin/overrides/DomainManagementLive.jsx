"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI } from "@/lib/api";

export default function DomainManagementLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tenants, setTenants] = useState([]);

  const load = async () => {
    try {
      const res = await platformAPI.superListTenants();
      setTenants(res.data || []);
    } catch {}
  };

  useEffect(() => {
    const s = getSuperSession();
    setSession(s);
    if (s) load();
  }, []);

  const approveSsl = async (t) => {
    try {
      await platformAPI.superUpdateTenant(t.tenantId, {
        domainStatus: { verified: true, sslStatus: "active" },
      });
      toast?.(`SSL activated for ${t.customDomain || t.subdomain}`);
      load();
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

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Domain &amp; SSL Management</h1>
          <div className="sub">Platform subdomains and custom hostnames routed via Control Plane</div>
        </div>
      </div>

      <div className="card">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Restaurant</th>
                <th>Platform Subdomain</th>
                <th>Custom Domain</th>
                <th>SSL Status</th>
                <th className="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((t) => (
                <tr key={t.tenantId}>
                  <td><b>{t.name}</b></td>
                  <td><code>{t.subdomain}.sapienceresto.com</code></td>
                  <td>{t.customDomain ? <code>{t.customDomain}</code> : <span className="text-ink-3">—</span>}</td>
                  <td>
                    <span className={`badge ${t.domainStatus?.sslStatus === "active" ? "ok" : ""}`}>
                      {t.domainStatus?.sslStatus || "none"}
                    </span>
                  </td>
                  <td className="num">
                    {t.customDomain && !t.domainStatus?.verified && (
                      <button type="button" className="btn sm primary" onClick={() => approveSsl(t)}>
                        Mark DNS Verified
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

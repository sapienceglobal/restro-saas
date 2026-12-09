"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI } from "@/lib/api";

const FLAGS = [
  ["onlineOrdering", "Online Ordering"],
  ["reservations", "Reservations"],
  ["catering", "Catering"],
  ["pos", "POS"],
  ["kds", "KDS"],
  ["loyalty", "Loyalty"],
  ["customDomain", "Custom Domain"],
  ["mobileApp", "Mobile App"],
];

export default function FeatureEntitlementsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTenants = async () => {
    try {
      const res = await platformAPI.superListTenants();
      setTenants(res.data || []);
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

  const toggleFlag = async (t, key) => {
    const current = t.entitlements || {};
    const nextEntitlements = { ...current, [key]: !current[key] };
    try {
      await platformAPI.superUpdateTenant(t.tenantId, { entitlements: nextEntitlements });
      toast?.(`${t.name}: ${key} ${nextEntitlements[key] ? "enabled" : "disabled"}`);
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

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Feature Entitlements Matrix</h1>
          <div className="sub">Toggle module access per restaurant tenant in real time</div>
        </div>
      </div>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading tenants…</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Tenant</th>
                  <th>Plan</th>
                  {FLAGS.map(([, label]) => <th key={label}>{label}</th>)}
                </tr>
              </thead>
              <tbody>
                {tenants.map((t) => (
                  <tr key={t.tenantId}>
                    <td><b>{t.name}</b></td>
                    <td className="uppercase text-xs2">{t.plan}</td>
                    {FLAGS.map(([key]) => {
                      const on = Boolean(t.entitlements?.[key]);
                      return (
                        <td key={key}>
                          <button
                            type="button"
                            onClick={() => toggleFlag(t, key)}
                            className={`badge cursor-pointer ${on ? "ok" : ""}`}
                          >
                            {on ? "ON" : "OFF"}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, platformAPI } from "@/lib/api";
import { validateCustomDomain, validateSubdomain } from "@/lib/validation";

export default function DomainSettingsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tenant, setTenant] = useState(null);
  const [subdomain, setSubdomain] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [saving, setSaving] = useState(false);
  const [isLocalHost, setIsLocalHost] = useState(false);

  const loadStore = async () => {
    try {
      const res = await platformAPI.getMyStore();
      const t = res.data?.tenant;
      setTenant(t);
      setSubdomain(t?.subdomain || "");
      setCustomDomain(t?.customDomain || "");
    } catch {}
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const h = window.location.hostname;
      setIsLocalHost(h === "localhost" || h.endsWith(".localhost") || h === "127.0.0.1");
    }
    const s = getMerchantSession();
    setSession(s);
    if (s) loadStore();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const err = validateSubdomain(subdomain) || validateCustomDomain(customDomain);
    if (err) {
      toast?.(err);
      return;
    }
    setSaving(true);
    try {
      await platformAPI.updateMyDomain({
        subdomain: subdomain.trim().toLowerCase(),
        customDomain: customDomain.trim().toLowerCase(),
      });
      toast?.("Domain configuration saved");
      loadStore();
    } catch (err) {
      toast?.(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleVerify = async (simulate = false) => {
    try {
      const res = await platformAPI.verifyMyDomain(simulate);
      toast?.(res.message || "Domain verification checked");
      loadStore();
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b text-center p-8">
          <h3>Sign in required</h3>
          <Link href="/merchant-login" className="btn primary mt-4">Merchant Login</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Domain &amp; Storefront Routing</h1>
          <div className="sub">Configure your platform subdomain and custom restaurant domain with automatic SSL</div>
        </div>
      </div>

      <form onSubmit={handleSave} className="card mb-4">
        <div className="card-h"><h3>Store Domains</h3></div>
        <div className="card-b form">
          <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
            <div className="field">
              <label>Platform Subdomain</label>
              <div className="flex items-center gap-2">
                <input className="inp flex-1" value={subdomain} onChange={(e) => setSubdomain(e.target.value)} />
                <span className="text-xs2 text-ink-3">.sapienceresto.com</span>
              </div>
            </div>
            <div className="field">
              <label>Custom Domain</label>
              <input className="inp" value={customDomain} onChange={(e) => setCustomDomain(e.target.value)} placeholder="orders.myrestaurant.com" />
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <button type="submit" disabled={saving} className="btn primary">
              <Icon name="globe" size={16} /> {saving ? "Saving…" : "Save Domain"}
            </button>
            {tenant?.customDomain && (
              <>
                <button type="button" onClick={() => handleVerify(false)} className="btn">
                  <Icon name="check" size={16} /> Verify DNS &amp; Activate SSL
                </button>
                {isLocalHost && !tenant.domainStatus?.verified && (
                  <button type="button" onClick={() => handleVerify(true)} className="btn sm">
                    Local Dev Verify
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </form>

      {tenant?.customDomain && (
        <div className="card">
          <div className="card-h">
            <h3>DNS Setup Instructions for {tenant.customDomain}</h3>
            <span className={`badge ${tenant.domainStatus?.verified ? "ok" : "warn"}`}>
              SSL: {tenant.domainStatus?.sslStatus || "pending_dns"}
            </span>
          </div>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Type</th><th>Host</th><th>Value</th></tr></thead>
              <tbody>
                <tr><td><b>CNAME</b></td><td><code>{tenant.customDomain}</code></td><td><code>shops.sapienceresto.com</code></td></tr>
                <tr><td><b>TXT</b></td><td><code>_sapience.{tenant.customDomain}</code></td><td><code>{tenant.domainStatus?.verificationToken}</code></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

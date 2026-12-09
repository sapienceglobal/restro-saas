"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getSuperSession, platformAPI } from "@/lib/api";

export default function SubscriptionPlansAndInvoicesLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [breakdown, setBreakdown] = useState({ starter: 0, growth: 0, enterprise: 0 });
  const [selectedTenant, setSelectedTenant] = useState("");
  const [loading, setLoading] = useState(true);

  const loadBilling = async () => {
    try {
      const res = await platformAPI.superListInvoices();
      const d = res.data || {};
      setInvoices(d.invoices || []);
      setTenants(d.tenants || []);
      setBreakdown(d.planBreakdown || { starter: 0, growth: 0, enterprise: 0 });
      if (!selectedTenant && d.tenants?.length) {
        setSelectedTenant(d.tenants[0].tenantId);
      }
    } catch (err) {
      toast?.(err.message || "Failed to load SaaS billing");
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
    loadBilling();
  }, []);

  const handleGenerateInvoice = async (e) => {
    e.preventDefault();
    if (!selectedTenant) return;
    try {
      const res = await platformAPI.superGenerateInvoice({ tenantId: selectedTenant, status: "paid" });
      toast?.(res.message || "Invoice generated");
      loadBilling();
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
          <h1>SaaS Subscription Plans &amp; Invoices</h1>
          <div className="sub">Platform revenue tiers and Control Plane billing ledger</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mob:grid-cols-1 mb-6">
        {[
          ["Starter", "$39/mo", breakdown.starter || 0],
          ["Growth", "$79/mo", breakdown.growth || 0],
          ["Enterprise", "$199/mo", breakdown.enterprise || 0],
        ].map(([name, price, count]) => (
          <div key={name} className="card">
            <div className="card-b">
              <div className="flex items-center justify-between">
                <b>{name}</b>
                <span className="badge ok">{count} tenants</span>
              </div>
              <div className="text-[26px] font-bold mt-2">{price}</div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleGenerateInvoice} className="card mb-5">
        <div className="card-h"><h3>Generate Monthly SaaS Invoice</h3></div>
        <div className="card-b flex items-center gap-3 flex-wrap">
          <select className="sel flex-1" value={selectedTenant} onChange={(e) => setSelectedTenant(e.target.value)}>
            {tenants.map((t) => (
              <option key={t.tenantId} value={t.tenantId}>{t.name} ({t.plan} · ${t.mrr}/mo)</option>
            ))}
          </select>
          <button type="submit" className="btn primary"><Icon name="plus" size={16} /> Generate Paid Invoice</button>
        </div>
      </form>

      <div className="card">
        <div className="card-h"><h3>Control Plane Invoices ({invoices.length})</h3></div>
        {loading ? (
          <div className="card-b">Loading invoices…</div>
        ) : invoices.length === 0 ? (
          <div className="card-b text-sm2 text-ink-3">No invoices generated yet.</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Invoice #</th><th>Tenant</th><th>Plan</th><th>Mode</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv._id}>
                    <td><b>{inv.invoiceNumber}</b></td>
                    <td>{inv.tenantName} <span className="text-xs2 text-ink-3">({inv.tenantId})</span></td>
                    <td className="uppercase">{inv.plan}</td>
                    <td className="capitalize">{inv.billingMode}</td>
                    <td><b>${Number(inv.amount).toFixed(2)}</b></td>
                    <td><span className={`badge ${inv.status === "paid" ? "ok" : "warn"} capitalize`}>{inv.status}</span></td>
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

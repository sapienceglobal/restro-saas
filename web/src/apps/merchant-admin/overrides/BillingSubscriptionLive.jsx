"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, platformAPI } from "@/lib/api";
import { validateStripeAccountId } from "@/lib/validation";

const PLANS = [
  { id: "starter", name: "Starter", price: 39, desc: "Storefront website + 30 themes + subdomain" },
  { id: "growth", name: "Growth", price: 79, desc: "Custom domain + POS + KDS + Loyalty + Catering & Reservations" },
  { id: "enterprise", name: "Enterprise", price: 199, desc: "White-label Mobile Apps + Multi-location + Priority SLA" },
];

export default function BillingSubscriptionLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tenant, setTenant] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscribing, setSubscribing] = useState("");
  const [connectInfo, setConnectInfo] = useState(null);
  const [connectInput, setConnectInput] = useState("");
  const [savingConnect, setSavingConnect] = useState(false);

  const loadBilling = async () => {
    try {
      const [billingRes, connectRes] = await Promise.all([
        platformAPI.getMyBilling(),
        platformAPI.getStripeConnect().catch(() => null),
      ]);
      setTenant(billingRes.data?.tenant);
      setInvoices(billingRes.data?.invoices || []);
      if (connectRes?.data) {
        setConnectInfo(connectRes.data);
        setConnectInput(connectRes.data.stripeAccountId || "");
      }
    } catch (err) {
      toast?.(err.message || "Failed to load billing");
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

    const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;
    const sessionId = params?.get("session_id");
    const connectParam = params?.get("connect");

    const init = async () => {
      if (sessionId) {
        try {
          const confirmRes = await platformAPI.confirmBillingSession(sessionId);
          toast?.(confirmRes.message || "Payment verified! Plan activated.");
        } catch (err) {
          toast?.(err.message || "Could not verify checkout session");
        }
        window.history.replaceState({}, "", window.location.pathname);
      } else if (connectParam === "complete") {
        toast?.("Stripe Connect onboarding return detected — syncing payout status.");
        window.history.replaceState({}, "", window.location.pathname);
      }
      await loadBilling();
    };

    init();
  }, []);

  const handleSubscribe = async (planId) => {
    setSubscribing(planId);
    try {
      const res = await platformAPI.subscribePlan(planId);
      const d = res.data || res;
      if (d.mode === "stripe" && d.checkoutUrl) {
        window.location.href = d.checkoutUrl;
        return;
      }
      toast?.(res.message || `Activated ${planId.toUpperCase()} plan!`);
      loadBilling();
    } catch (err) {
      toast?.(err.message);
    } finally {
      setSubscribing("");
    }
  };

  const handleSaveConnect = async (e) => {
    e.preventDefault();
    const err = validateStripeAccountId(connectInput, { required: false });
    if (err) {
      toast?.(err);
      return;
    }
    setSavingConnect(true);
    try {
      const res = await platformAPI.updateStripeConnect(connectInput.trim());
      setConnectInfo(res.data);
      toast?.(res.message || "Payout account saved");
    } catch (err) {
      toast?.(err.message || "Failed to save Stripe Connect account");
    } finally {
      setSavingConnect(false);
    }
  };

  const handleLaunchExpressConnect = async () => {
    setSavingConnect(true);
    try {
      const res = await platformAPI.onboardStripeConnect();
      if (res.data?.onboardingUrl) {
        window.location.href = res.data.onboardingUrl;
        return;
      }
      toast?.("Stripe Connect onboarding link ready.");
    } catch (err) {
      toast?.(err.message || "Enable Stripe Connect first or bind an acct_ ID below.");
    } finally {
      setSavingConnect(false);
    }
  };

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

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>SaaS Plan &amp; Billing</h1>
          <div className="sub">
            Current Plan: <b className="uppercase">{tenant?.plan || "growth"}</b> · Status:{" "}
            <span className="badge ok">{tenant?.subscriptionStatus || "trial"}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mob:grid-cols-1 mb-6">
        {PLANS.map((p) => {
          const isCurrent = tenant?.plan === p.id && tenant?.subscriptionStatus === "active";
          return (
            <div key={p.id} className="card" style={{ borderColor: tenant?.plan === p.id ? "var(--pri)" : undefined, borderWidth: tenant?.plan === p.id ? 2 : 1 }}>
              <div className="card-b">
                <div className="flex items-center justify-between">
                  <b className="text-[18px]">{p.name}</b>
                  {tenant?.plan === p.id && <span className="badge ok">Current</span>}
                </div>
                <div className="text-[28px] font-bold mt-2">${p.price}<span className="text-sm2 text-ink-3">/mo</span></div>
                <p className="text-sm2 text-ink-3 mt-2">{p.desc}</p>
                <button
                  type="button"
                  disabled={Boolean(subscribing) || isCurrent}
                  onClick={() => handleSubscribe(p.id)}
                  className="btn primary w-full justify-center mt-4"
                >
                  {subscribing === p.id ? "Activating…" : isCurrent ? "Active Plan" : `Switch to ${p.name}`}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card mb-6">
        <div className="card-h">
          <div>
            <h3>Direct Restaurant Bank Payouts (Stripe Connect)</h3>
            <div className="text-xs2 text-ink-3 mt-0.5">
              When connected, customer card payments route directly to this restaurant&apos;s Stripe account via destination transfers.
            </div>
          </div>
          <span className={`badge ${connectInfo?.stripeAccountId ? "ok" : "warn"}`}>
            {connectInfo?.stripeAccountId ? `Linked: ${connectInfo.stripeAccountId}` : "Platform Settlement"}
          </span>
        </div>
        <div className="card-b">
          <form onSubmit={handleSaveConnect} className="flex items-end gap-3 flex-wrap">
            <div className="field flex-1" style={{ minWidth: 260, margin: 0 }}>
              <label>Connected Stripe Account ID (<code>acct_...</code>)</label>
              <input
                className="inp"
                placeholder="acct_1Nxxxxxxxxxxxxxx (leave blank to clear)"
                value={connectInput}
                onChange={(e) => setConnectInput(e.target.value)}
              />
            </div>
            <button type="submit" disabled={savingConnect} className="btn primary">
              <Icon name="check" size={16} /> Save Payout Account
            </button>
            <button
              type="button"
              disabled={savingConnect || !connectInfo?.stripeConfigured}
              onClick={handleLaunchExpressConnect}
              className="btn"
              title={!connectInfo?.stripeConfigured ? "Requires STRIPE_SECRET_KEY in backend .env" : "Start Stripe Express Onboarding"}
            >
              <Icon name="card" size={16} /> Stripe Express Onboarding
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-h"><h3>Platform Subscription Invoices</h3></div>
        {loading ? (
          <div className="card-b">Loading invoices…</div>
        ) : invoices.length === 0 ? (
          <div className="card-b text-sm2 text-ink-3">No subscription invoices issued yet. Switch or activate a plan above to generate one.</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead><tr><th>Invoice #</th><th>Plan</th><th>Mode</th><th>Amount</th><th>Status</th></tr></thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv._id}>
                    <td><b>{inv.invoiceNumber}</b></td>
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

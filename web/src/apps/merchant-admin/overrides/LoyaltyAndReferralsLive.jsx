"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, loyaltyAPI, referralAPI } from "@/lib/api";
import { validateMoney } from "@/lib/validation";

export default function LoyaltyAndReferralsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [stats, setStats] = useState(null);
  const [settings, setSettings] = useState({
    enabled: true,
    refereeDiscountValue: 25,
    refereeMinOrder: 30,
    referrerRewardValue: 25,
    couponValidityDays: 30,
  });
  const [referrals, setReferrals] = useState([]);
  const [saving, setSaving] = useState(false);

  const loadAll = async () => {
    try {
      const [st, refSet, refList] = await Promise.all([
        loyaltyAPI.getMerchantStats().catch(() => ({ data: null })),
        referralAPI.getAdminSettings().catch(() => ({ data: null })),
        referralAPI.listAdminReferrals().catch(() => ({ data: [] })),
      ]);
      setStats(st.data);
      if (refSet.data) setSettings((prev) => ({ ...prev, ...refSet.data }));
      setReferrals(refList.data?.referrals || refList.data || []);
    } catch {}
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (s) loadAll();
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    const err =
      validateMoney(settings.refereeDiscountValue, "Friend Discount", { min: 0, max: 1000 }) ||
      validateMoney(settings.refereeMinOrder, "Friend Min Order", { min: 0, max: 5000 }) ||
      validateMoney(settings.referrerRewardValue, "Referrer Reward", { min: 0, max: 1000 }) ||
      validateMoney(settings.couponValidityDays, "Validity (days)", { min: 1, max: 365 });
    if (err) {
      toast?.(err);
      return;
    }
    setSaving(true);
    try {
      await referralAPI.updateAdminSettings({
        enabled: Boolean(settings.enabled),
        refereeDiscountValue: Number(settings.refereeDiscountValue),
        refereeMinOrder: Number(settings.refereeMinOrder),
        referrerRewardValue: Number(settings.referrerRewardValue),
        couponValidityDays: Number(settings.couponValidityDays),
      });
      toast?.("Referral program settings updated");
      loadAll();
    } catch (err) {
      toast?.(err.message);
    } finally {
      setSaving(false);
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
          <h1>Loyalty &amp; Referral Program</h1>
          <div className="sub">Manage points rewards and Invite &amp; Earn settings for <code>/site/{session.tenantId}/rewards-wallet</code></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mob:grid-cols-1 mb-6">
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Loyalty Members</div><div className="text-[26px] font-bold mt-1">{stats?.totalMembers ?? 0}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Points Issued</div><div className="text-[26px] font-bold mt-1">{stats?.totalPointsIssued ?? 0}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Referrals Tracked</div><div className="text-[26px] font-bold mt-1">{referrals.length}</div></div></div>
      </div>

      <form onSubmit={handleSaveSettings} className="card mb-5">
        <div className="card-h">
          <h3>Referral Program Rules</h3>
          <label className="flex items-center gap-2 text-sm2">
            <input type="checkbox" checked={Boolean(settings.enabled)} onChange={(e) => setSettings({ ...settings, enabled: e.target.checked })} />
            Enabled
          </label>
        </div>
        <div className="card-b form">
          <div className="grid grid-cols-4 gap-3 mob:grid-cols-1">
            <div className="field"><label>Friend Discount ($)</label><input className="inp" type="number" value={settings.refereeDiscountValue} onChange={(e) => setSettings({ ...settings, refereeDiscountValue: e.target.value })} /></div>
            <div className="field"><label>Friend Min Order ($)</label><input className="inp" type="number" value={settings.refereeMinOrder} onChange={(e) => setSettings({ ...settings, refereeMinOrder: e.target.value })} /></div>
            <div className="field"><label>Referrer Reward ($)</label><input className="inp" type="number" value={settings.referrerRewardValue} onChange={(e) => setSettings({ ...settings, referrerRewardValue: e.target.value })} /></div>
            <div className="field"><label>Validity (days)</label><input className="inp" type="number" value={settings.couponValidityDays} onChange={(e) => setSettings({ ...settings, couponValidityDays: e.target.value })} /></div>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={saving} className="btn primary">
              <Icon name="check" size={16} /> {saving ? "Saving…" : "Save Referral Rules"}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { loyaltyAPI, referralAPI } from "@/lib/api";
import { useToast } from "@/components/ui/interactive";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

export default function LiveRewardsAndReferrals({ t }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();

  const [program, setProgram] = useState(null);
  const [history, setHistory] = useState([]);
  const [myCoupons, setMyCoupons] = useState([]);
  const [referral, setReferral] = useState(null);
  const [pointsBalance, setPointsBalance] = useState(0);
  const [friendCode, setFriendCode] = useState("");
  const [loading, setLoading] = useState(true);

  const tenantId = cart?.tenantId;
  const isLoggedIn = Boolean(cart?.customer?.token);

  const loadData = async () => {
    if (!tenantId) return;
    try {
      const prog = await referralAPI.getProgram(tenantId);
      setProgram(prog.data);

      if (isLoggedIn) {
        const [histRes, cpnRes, refRes] = await Promise.all([
          loyaltyAPI.getHistory(tenantId).catch(() => ({ data: {} })),
          loyaltyAPI.getMyCoupons(tenantId).catch(() => ({ data: [] })),
          referralAPI.getMe(tenantId).catch(() => ({ data: null })),
        ]);
        const histPayload = histRes.data || {};
        setPointsBalance(histPayload.currentBalance ?? cart.customer?.user?.loyaltyPoints ?? 0);
        setHistory(histPayload.transactions || []);
        setMyCoupons(cpnRes.data || []);
        setReferral(refRes.data || null);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [tenantId, isLoggedIn]);

  if (!cart) return null;

  const handleRedeem = async (pts) => {
    try {
      const res = await loyaltyAPI.redeem(pts, tenantId);
      toast?.(res.message || "Points redeemed into a coupon!");
      loadData();
    } catch (err) {
      toast?.(err.message || "Unable to redeem points");
    }
  };

  const handleApplyReferral = async (e) => {
    e.preventDefault();
    if (!friendCode.trim()) return;
    try {
      const res = await referralAPI.applyCode(friendCode.trim(), tenantId);
      toast?.(res.message || "Referral code applied!");
      setFriendCode("");
      loadData();
    } catch (err) {
      toast?.(err.message || "Could not apply referral code");
    }
  };

  return (
    <section className="sf-page">
      <div className="sf-in max-w-[920px] mx-auto">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
          <div>
            <div className="lbl-up" style={{ color: "var(--t-pri)" }}>{t.name}</div>
            <h1 className="td text-[36px]">Loyalty Rewards &amp; Referrals</h1>
          </div>
          <Go to="menu-landing" className="btn primary">Order &amp; Earn Points</Go>
        </div>

        {!isLoggedIn ? (
          <div className="card mb-6">
            <div className="card-b text-center py-10">
              <Icon name="award" size={32} />
              <h3 className="mt-3 text-[20px] font-bold">Sign in to view your rewards &amp; referral code</h3>
              <p className="mut mt-1">Earn points on every order at {t.name} and invite friends for bonus discounts.</p>
              <div className="flex items-center justify-center gap-3 mt-5">
                <Go as="button" to="sign-in" className="btn primary">Sign In</Go>
                <Go as="button" to="sign-up" className="btn">Create Account</Go>
              </div>
            </div>
          </div>
        ) : loading ? (
          <div className="card"><div className="card-b">Loading rewards…</div></div>
        ) : (
          <div className="grid grid-cols-2 gap-5 mob:grid-cols-1">
            <div className="card">
              <div className="card-h"><h3>Loyalty Balance</h3><span className="badge ok">{pointsBalance} pts</span></div>
              <div className="card-b">
                <p className="text-sm2 mut">Redeem 500 points for $5 off or 1,000 points for $10 off your next order.</p>
                <div className="flex gap-2 mt-4 flex-wrap">
                  <button type="button" className="btn sm primary" disabled={pointsBalance < 500} onClick={() => handleRedeem(500)}>
                    Redeem 500 pts ($5)
                  </button>
                  <button type="button" className="btn sm" disabled={pointsBalance < 1000} onClick={() => handleRedeem(1000)}>
                    Redeem 1000 pts ($10)
                  </button>
                </div>

                {myCoupons.length > 0 && (
                  <div className="mt-5">
                    <b className="text-sm2">Your Reward Coupons</b>
                    <div className="flex flex-col gap-2 mt-2">
                      {myCoupons.map((c) => (
                        <div key={c._id} className="srow">
                          <code>{c.code}</code>
                          <span className="text-xs2 mut flex-1">{c.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {history.length > 0 && (
                  <div className="mt-5">
                    <b className="text-sm2">Recent Activity</b>
                    {history.slice(0, 5).map((tx) => (
                      <div key={tx._id} className="sumrow text-xs2">
                        <span>{tx.description}</span>
                        <b>{tx.points > 0 ? `+${tx.points}` : tx.points}</b>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="card">
              <div className="card-h"><h3>{program?.title || "Refer a Friend"}</h3></div>
              <div className="card-b form">
                <p className="text-sm2 mut">{program?.description || "Invite friends and earn bonus loyalty points when they order."}</p>
                {referral?.code && (
                  <div className="card p-3" style={{ background: "var(--t-soft)" }}>
                    <div className="text-xs2 mut">Your Referral Code</div>
                    <div className="text-[22px] font-bold tracking-wider mt-1">{referral.code}</div>
                  </div>
                )}

                <form onSubmit={handleApplyReferral} className="flex gap-2 mt-2">
                  <input className="inp flex-1 uppercase" value={friendCode} onChange={(e) => setFriendCode(e.target.value)} placeholder="Enter friend's code" />
                  <button type="submit" className="btn primary sm">Apply</button>
                </form>

                {referral?.stats && (
                  <div className="text-xs2 mut mt-2">
                    Invited: <b>{referral.stats.invited}</b> · Rewarded: <b>{referral.stats.rewarded}</b> · Earned: <b>{referral.stats.pointsEarned} pts</b>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

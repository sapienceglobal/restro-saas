"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { couponAPI, getMerchantSession } from "@/lib/api";
import { todayIsoLocal, validateMoney, validateNonPastDate } from "@/lib/validation";

export default function CouponsOffersLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minDate, setMinDate] = useState("");
  const [form, setForm] = useState({
    code: "",
    type: "percentage",
    value: "20",
    minCartValue: "20",
    endDate: "",
    description: "",
  });

  const loadCoupons = async () => {
    try {
      const res = await couponAPI.listMerchant();
      setCoupons(res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load coupons");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMinDate(todayIsoLocal());
    const future = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
    setForm((prev) => (prev.endDate ? prev : { ...prev, endDate: future.toISOString().slice(0, 10) }));
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    loadCoupons();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const cleanCode = form.code.trim().toUpperCase();
    if (!/^[A-Z0-9_-]{3,20}$/.test(cleanCode)) {
      toast?.("Promo code must be 3–20 letters/numbers (hyphens/underscores allowed).");
      return;
    }
    const maxVal = form.type === "percentage" ? 100 : 5000;
    const minVal = form.type === "percentage" ? 1 : 0.5;
    const valErr = validateMoney(form.value, form.type === "percentage" ? "Discount percentage" : "Discount amount", {
      min: minVal,
      max: maxVal,
    });
    if (valErr) {
      toast?.(valErr);
      return;
    }
    const minCartErr = validateMoney(form.minCartValue || "0", "Minimum cart", { min: 0, max: 10000, required: false });
    if (minCartErr) {
      toast?.(minCartErr);
      return;
    }
    if (form.endDate) {
      const dateErr = validateNonPastDate(form.endDate, "Expiry date");
      if (dateErr) {
        toast?.(dateErr);
        return;
      }
    }

    try {
      const expiryIso = form.endDate
        ? new Date(`${form.endDate}T23:59:59`).toISOString()
        : new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString();
      await couponAPI.createMerchant({
        code: cleanCode,
        name: `${cleanCode} Promo`,
        type: form.type,
        value: Number(form.value),
        minCartValue: Number(form.minCartValue || 0),
        endDate: expiryIso,
        description: form.description.trim() || "Storefront promo discount",
        isActive: true,
      });
      setForm((prev) => ({ ...prev, code: "", value: "20", minCartValue: "20", description: "" }));
      toast?.("Promo code created!");
      loadCoupons();
    } catch (err) {
      toast?.(err.message || "Failed to create coupon");
    }
  };

  const handleDelete = async (id) => {
    try {
      await couponAPI.deleteMerchant(id);
      toast?.("Coupon removed");
      loadCoupons();
    } catch (err) {
      toast?.(err.message);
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
          <h1>Coupons &amp; Promo Offers</h1>
          <div className="sub">Promo codes work immediately in <code>/site/{session.tenantId}/cart</code></div>
        </div>
      </div>

      <form onSubmit={handleCreate} className="card mb-5">
        <div className="card-h"><h3>Create Promo Code</h3></div>
        <div className="card-b form">
          <div className="grid grid-cols-5 gap-3 mob:grid-cols-1">
            <input className="inp uppercase" required minLength={3} maxLength={20} value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="Code (e.g. SAVE20)" />
            <select className="sel" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="percentage">Percentage (%)</option>
              <option value="flat">Flat ($ off)</option>
            </select>
            <input className="inp" type="number" min="1" max={form.type === "percentage" ? 100 : 5000} step="0.5" required value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} placeholder={form.type === "percentage" ? "% (1-100)" : "Amount ($)"} />
            <input className="inp" type="number" min="0" step="0.5" value={form.minCartValue} onChange={(e) => setForm({ ...form, minCartValue: e.target.value })} placeholder="Min cart ($)" />
            <input className="inp" type="date" min={minDate || undefined} value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} title="Expiry date" />
          </div>
          <div className="flex gap-3">
            <input className="inp flex-1" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description (optional)" />
            <button type="submit" className="btn primary"><Icon name="plus" size={16} /> Create Coupon</button>
          </div>
        </div>
      </form>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading coupons…</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Discount</th>
                  <th>Min Cart</th>
                  <th>Used</th>
                  <th>Status</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((c) => (
                  <tr key={c._id}>
                    <td><b>{c.code}</b><div className="text-xs2 text-ink-3">{c.description}</div></td>
                    <td>{c.type === "percentage" ? `${c.value}%` : `$${c.value}`}</td>
                    <td>${Number(c.minCartValue || 0)}</td>
                    <td>{c.usedCount || 0}</td>
                    <td><span className={`badge ${c.isActive ? "ok" : ""}`}>{c.isActive ? "Active" : "Inactive"}</span></td>
                    <td className="num">
                      <button type="button" className="btn sm" onClick={() => handleDelete(c._id)}>Delete</button>
                    </td>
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

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { crmAPI, getMerchantSession, platformAPI } from "@/lib/api";
import { validateEmail, validatePersonName, validatePhone } from "@/lib/validation";

export default function CustomersCrmLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", phone: "", notes: "" });

  const loadCustomers = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s.restaurantId;
      setRestaurantId(restId);
      const res = await crmAPI.listCustomers(restId);
      setCustomers(res.data?.customers || res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load CRM customers");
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
    loadCustomers(s);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const err =
      validatePersonName(form.name, "Customer Name") ||
      validateEmail(form.email, { required: false }) ||
      validatePhone(form.phone, { required: false, label: "Phone" });
    if (err) {
      toast?.(err);
      return;
    }
    if (!form.email.trim() && !form.phone.trim()) {
      toast?.("Enter at least an email address or phone number.");
      return;
    }
    try {
      await crmAPI.createCustomer(restaurantId, form);
      setForm({ name: "", email: "", phone: "", notes: "" });
      toast?.("Customer added to CRM");
      loadCustomers(session);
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

  const filtered = customers.filter((c) => {
    if (!q.trim()) return true;
    const term = q.toLowerCase();
    return (
      String(c.name || "").toLowerCase().includes(term) ||
      String(c.email || "").toLowerCase().includes(term) ||
      String(c.phone || "").toLowerCase().includes(term)
    );
  });

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Customer CRM Directory</h1>
          <div className="sub">{customers.length} customers across online orders, reservations, and manual entries</div>
        </div>
      </div>

      <form onSubmit={handleAdd} className="card mb-5">
        <div className="card-h"><h3>Add Customer Record</h3></div>
        <div className="card-b grid grid-cols-5 gap-3 mob:grid-cols-1">
          <input className="inp" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" />
          <input className="inp" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" />
          <input className="inp" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
          <input className="inp" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="VIP / Dietary note" />
          <button type="submit" className="btn primary"><Icon name="plus" size={16} /> Add Customer</button>
        </div>
      </form>

      <div className="card">
        <div className="toolbar">
          <input className="inp" style={{ width: 280 }} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone…" />
        </div>
        {loading ? (
          <div className="card-b">Loading CRM…</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th className="num">Orders</th>
                  <th className="num">Total Spend</th>
                  <th className="num">Loyalty Pts</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c, idx) => (
                  <tr key={c._id || c.id || idx}>
                    <td><b>{c.name || "Guest"}</b></td>
                    <td>
                      <div>{c.email || "—"}</div>
                      <div className="text-xs2 text-ink-3">{c.phone || ""}</div>
                    </td>
                    <td className="num">{c.totalOrders ?? c.ordersCount ?? 0}</td>
                    <td className="num">${Number(c.totalSpent ?? c.lifetimeValue ?? 0).toFixed(2)}</td>
                    <td className="num">{c.loyaltyPoints || 0}</td>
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

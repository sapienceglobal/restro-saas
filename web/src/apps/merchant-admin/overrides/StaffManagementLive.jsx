"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { employeeAPI, getMerchantSession, platformAPI } from "@/lib/api";
import {
  validateEmail,
  validateMoney,
  validatePersonName,
  validatePhone,
  validatePin4,
} from "@/lib/validation";

export default function StaffManagementLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    role: "cashier",
    hourlyRate: "18",
    pin: "",
  });

  const loadStaff = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s.restaurantId;
      setRestaurantId(restId);
      const [empRes, payRes] = await Promise.all([
        employeeAPI.list(restId),
        employeeAPI.payroll(restId).catch(() => ({ data: [] })),
      ]);
      setEmployees(empRes.data || []);
      setPayroll(payRes.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load staff");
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
    loadStaff(s);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const err =
      validatePersonName(form.firstName, "First name") ||
      validatePersonName(form.lastName, "Last name") ||
      validatePhone(form.phone, { required: true, label: "Phone" }) ||
      validateEmail(form.email, { required: false }) ||
      validateMoney(form.hourlyRate, "Hourly rate", { min: 1, max: 500 }) ||
      validatePin4(form.pin, { required: false, label: "POS PIN" });
    if (err) {
      toast?.(err);
      return;
    }
    try {
      await employeeAPI.create(restaurantId, {
        ...form,
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        hourlyRate: Number(form.hourlyRate || 15),
        ...(form.pin.trim() ? { pin: form.pin.trim() } : {}),
      });
      setForm({ firstName: "", lastName: "", phone: "", email: "", role: "cashier", hourlyRate: "18", pin: "" });
      toast?.("Staff member added!");
      loadStaff(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleClock = async (pin, action) => {
    try {
      const res = action === "in"
        ? await employeeAPI.clockIn(pin, restaurantId)
        : await employeeAPI.clockOut(pin, restaurantId);
      toast?.(res.message || `Clocked ${action}`);
      loadStaff(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleRemove = async (id) => {
    try {
      await employeeAPI.remove(id);
      toast?.("Employee removed");
      loadStaff(session);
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

  const payMap = new Map(payroll.map((p) => [String(p.employeeId), p]));

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Staff, POS PINs &amp; Payroll</h1>
          <div className="sub">Isolated team roster &amp; shift clock-in/out for <code>{session.tenantId}</code> · Newly launched stores start with default Manager PIN <code>1234</code></div>
        </div>
      </div>

      <form onSubmit={handleAdd} className="card mb-5">
        <div className="card-h"><h3>Add Team Member</h3></div>
        <div className="card-b form">
          <div className="grid grid-cols-4 gap-3 mob:grid-cols-1">
            <input className="inp" required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First name *" />
            <input className="inp" required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last name *" />
            <input className="inp" type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone *" />
            <input className="inp" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email (optional)" />
          </div>
          <div className="grid grid-cols-4 gap-3 mob:grid-cols-1">
            <select className="sel" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="manager">Manager</option>
              <option value="cashier">Cashier</option>
              <option value="chef">Chef</option>
              <option value="waiter">Waiter</option>
            </select>
            <input className="inp" type="number" min="1" max="500" step="0.5" value={form.hourlyRate} onChange={(e) => setForm({ ...form, hourlyRate: e.target.value })} placeholder="Hourly rate ($)" />
            <input className="inp" maxLength={4} pattern="\d{4}" value={form.pin} onChange={(e) => setForm({ ...form, pin: e.target.value })} placeholder="4-digit POS PIN (auto)" />
            <button type="submit" className="btn primary"><Icon name="plus" size={16} /> Add Staff</button>
          </div>
        </div>
      </form>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading staff…</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>POS PIN</th>
                  <th className="num">Rate</th>
                  <th className="num">Hours / Owed</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e) => {
                  const p = payMap.get(String(e._id));
                  return (
                    <tr key={e._id}>
                      <td><b>{e.firstName} {e.lastName}</b><div className="text-xs2 text-ink-3">{e.phone}</div></td>
                      <td className="capitalize">{e.role}</td>
                      <td><code>{e.pin}</code></td>
                      <td className="num">${Number(e.hourlyRate || 0)}/hr</td>
                      <td className="num">{p ? `${p.totalHours}h ($${p.amountOwed})` : "0h"}</td>
                      <td className="num">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" className="btn sm" onClick={() => handleClock(e.pin, "in")}>Clock In</button>
                          <button type="button" className="btn sm" onClick={() => handleClock(e.pin, "out")}>Clock Out</button>
                          <button type="button" className="btn sm" onClick={() => handleRemove(e._id)}>Remove</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

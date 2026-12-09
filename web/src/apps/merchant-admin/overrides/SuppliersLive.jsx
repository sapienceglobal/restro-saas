"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, platformAPI, supplierAPI } from "@/lib/api";
import { validateEmail, validatePhone, validateRequiredText } from "@/lib/validation";

export default function SuppliersLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("Produce & Spices");

  const load = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s?.restaurantId;
      setRestaurantId(restId);
      if (restId) {
        const res = await supplierAPI.list(restId);
        setSuppliers(res.data || []);
      }
    } catch (err) {
      toast?.(err.message || "Failed to load suppliers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (s) load(s);
    else setLoading(false);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const err =
      validateRequiredText(name, "Supplier Name", 2, 80) ||
      validatePhone(phone, { required: false, label: "Phone" }) ||
      validateEmail(email, { required: false });
    if (err) {
      toast?.(err);
      return;
    }
    try {
      await supplierAPI.create(restaurantId, {
        name: name.trim(),
        contactPerson: contactPerson.trim(),
        phone: phone.trim(),
        email: email.trim(),
        category,
      });
      setName("");
      setContactPerson("");
      setPhone("");
      setEmail("");
      toast?.("Supplier added");
      load(session);
    } catch (err) {
      toast?.(err.message || "Could not create supplier");
    }
  };

  const handleRemove = async (id) => {
    try {
      await supplierAPI.remove(id);
      toast?.("Supplier removed");
      load(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/merchant-login" className="btn primary">Sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Suppliers &amp; Vendors</h1>
          <div className="sub">Ingredient vendors linked to inventory for <code>{session.tenantId}</code></div>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-3 mob:grid-cols-1">
        <div className="card" style={{ gridColumn: "span 2" }}>
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Vendor Name</th>
                  <th>Contact</th>
                  <th>Category</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={4}>Loading suppliers…</td></tr>
                ) : suppliers.length === 0 ? (
                  <tr><td colSpan={4} className="text-center py-6 text-ink-3">No suppliers added yet.</td></tr>
                ) : (
                  suppliers.map((sup) => (
                    <tr key={sup._id}>
                      <td><b>{sup.name}</b><div className="text-xs2 text-ink-3">{sup.email || "—"}</div></td>
                      <td>{sup.contactPerson || "—"}<div className="text-xs2 text-ink-3">{sup.phone || ""}</div></td>
                      <td>{sup.category || "General"}</td>
                      <td className="num">
                        <button type="button" className="btn sm" onClick={() => handleRemove(sup._id)}>Delete</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <form onSubmit={handleCreate} className="card">
          <div className="card-h"><h3>Add Vendor</h3></div>
          <div className="card-b space-y-3">
            <div className="field">
              <label>Supplier Name</label>
              <input className="inp" required placeholder="Sysco Metro Foods" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="field">
              <label>Contact Person</label>
              <input className="inp" placeholder="Alex Rivera" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} />
            </div>
            <div className="field">
              <label>Phone</label>
              <input className="inp" placeholder="(212) 555-0188" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="field">
              <label>Email</label>
              <input className="inp" type="email" placeholder="orders@vendor.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="field">
              <label>Category</label>
              <input className="inp" value={category} onChange={(e) => setCategory(e.target.value)} />
            </div>
            <button type="submit" className="btn primary btn-block">
              <Icon name="plus" size={16} /> Add Supplier
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

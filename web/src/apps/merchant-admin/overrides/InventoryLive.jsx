"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, inventoryAPI, platformAPI } from "@/lib/api";
import { validateMoney, validateRequiredText } from "@/lib/validation";

export default function InventoryLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    name: "",
    category: "Dry Goods",
    quantity: "25",
    unit: "kg",
    lowStockThreshold: "5",
    costPerUnit: "4",
  });

  const loadInv = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s.restaurantId;
      setRestaurantId(restId);
      const res = await inventoryAPI.list(restId);
      setItems(res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load inventory");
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
    loadInv(s);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const err =
      validateRequiredText(form.name, "Ingredient Name", 2, 80) ||
      validateRequiredText(form.category, "Category", 2, 50) ||
      validateMoney(form.quantity, "Quantity", { min: 0, max: 100000 }) ||
      validateMoney(form.lowStockThreshold, "Low stock threshold", { min: 0, max: 10000 }) ||
      validateMoney(form.costPerUnit, "Cost per unit", { min: 0, max: 10000, required: false });
    if (err) {
      toast?.(err);
      return;
    }
    try {
      await inventoryAPI.create(restaurantId, {
        name: form.name.trim(),
        category: form.category.trim(),
        quantity: Number(form.quantity),
        unit: form.unit,
        lowStockThreshold: Number(form.lowStockThreshold),
        costPerUnit: Number(form.costPerUnit),
      });
      setForm({ ...form, name: "" });
      toast?.("Ingredient added");
      loadInv(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleReceive = async (id) => {
    try {
      await inventoryAPI.receive(id, { quantity: 5 });
      toast?.("+5 added to stock");
      loadInv(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleWaste = async (id) => {
    try {
      await inventoryAPI.wastage(id, { quantity: 1, reason: "Kitchen adjustment" });
      toast?.("-1 logged as wastage");
      loadInv(session);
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
          <h1>Kitchen Inventory &amp; Stock</h1>
          <div className="sub">Real-time ingredient quantities, restocks, and wastage logs</div>
        </div>
      </div>

      <form onSubmit={handleCreate} className="card mb-5">
        <div className="card-h"><h3>Add Ingredient</h3></div>
        <div className="card-b grid grid-cols-6 gap-2 mob:grid-cols-1">
          <input className="inp" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ingredient name *" />
          <input className="inp" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" />
          <input className="inp" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} placeholder="Qty" />
          <select className="sel" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
            {["kg", "g", "lb", "oz", "liter", "ml", "pieces", "dozen", "pack"].map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
          <input className="inp" type="number" value={form.lowStockThreshold} onChange={(e) => setForm({ ...form, lowStockThreshold: e.target.value })} placeholder="Low alert" />
          <button type="submit" className="btn primary"><Icon name="plus" size={16} /> Add</button>
        </div>
      </form>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading inventory…</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Ingredient</th>
                  <th>Category</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => {
                  const low = Number(it.quantity) <= Number(it.lowStockThreshold || 5);
                  return (
                    <tr key={it._id}>
                      <td><b>{it.name}</b></td>
                      <td>{it.category}</td>
                      <td><b>{it.quantity} {it.unit}</b></td>
                      <td><span className={`badge ${low ? "bad" : "ok"}`}>{low ? "Low Stock" : "Healthy"}</span></td>
                      <td className="num">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" className="btn sm primary" onClick={() => handleReceive(it._id)}>+5 Restock</button>
                          <button type="button" className="btn sm" onClick={() => handleWaste(it._id)}>-1 Waste</button>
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

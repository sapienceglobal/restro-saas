"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, platformAPI, tableAPI } from "@/lib/api";
import { validateMoney, validateRequiredText } from "@/lib/validation";

export default function TablesAndQrLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurantId, setRestaurantId] = useState(null);
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tableNumber, setTableNumber] = useState("");
  const [capacity, setCapacity] = useState("4");
  const [floor, setFloor] = useState("Main");
  const [origin, setOrigin] = useState("http://localhost:3000");

  const load = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s?.restaurantId;
      setRestaurantId(restId);
      if (restId) {
        const res = await tableAPI.list(restId);
        setTables(res.data || []);
      }
    } catch (err) {
      toast?.(err.message || "Failed to load tables");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (typeof window !== "undefined") setOrigin(window.location.origin);
    if (!s) {
      setLoading(false);
      return;
    }
    load(s);
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!restaurantId) return;
    const err =
      validateRequiredText(tableNumber, "Table Number / Label", 1, 12) ||
      validateMoney(capacity, "Seat Capacity", { min: 1, max: 30 }) ||
      validateRequiredText(floor || "Main", "Floor / Zone", 1, 30);
    if (err) {
      toast?.(err);
      return;
    }
    try {
      await tableAPI.create({
        restaurantId,
        tableNumber: tableNumber.trim(),
        capacity: Number(capacity || 4),
        floor: floor.trim() || "Main",
      });
      setTableNumber("");
      toast?.("Table added");
      load(session);
    } catch (err) {
      toast?.(err.message || "Could not create table");
    }
  };

  const toggleStatus = async (tbl) => {
    try {
      const next = tbl.status === "occupied" ? "available" : "occupied";
      await tableAPI.updateStatus(tbl._id, { status: next });
      toast?.(`${tbl.tableNumber} marked ${next}`);
      load(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/merchant-login" className="btn primary">Sign in as Merchant</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Tables &amp; Dine-in QR Ordering</h1>
          <div className="sub">Synced with live POS Dine-in &amp; storefront QR links for <code>{session.tenantId}</code></div>
        </div>
        <div className="flex gap-2">
          <Link href="/pos/pos-order-builder" className="btn primary">Launch POS</Link>
        </div>
      </div>

      <div className="grid gap-4 grid-cols-3 mob:grid-cols-1 mb-6">
        <div className="card" style={{ gridColumn: "span 2" }}>
          <div className="card-h"><h3>Active Floor Tables ({tables.length})</h3></div>
          <div className="card-b">
            {loading ? (
              <div>Loading floor plan…</div>
            ) : (
              <div className="grid grid-cols-3 tab:grid-cols-2 mob:grid-cols-1 gap-3">
                {tables.map((t) => {
                  const qrUrl = `${origin}/site/${session.tenantId}/dine-in-qr-session?table=${encodeURIComponent(t.tableNumber)}`;
                  return (
                    <div key={t._id} className="card">
                      <div className="card-b space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <b className="text-lg">{t.tableNumber}</b>
                          <span className={`badge ${t.status === "available" ? "ok" : "bad"} capitalize`}>{t.status}</span>
                        </div>
                        <div className="text-xs2 text-ink-3">{t.floor} · {t.capacity} seats</div>
                        <div className="flex flex-wrap gap-2 pt-2">
                          <button type="button" className="btn sm flex-1 min-w-0 justify-center whitespace-nowrap" onClick={() => toggleStatus(t)}>
                            Toggle
                          </button>
                          <a href={qrUrl} target="_blank" rel="noreferrer" className="btn sm primary flex-1 min-w-0 justify-center whitespace-nowrap">
                            QR Menu
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-h"><h3>Add New Table</h3></div>
          <div className="card-b">
            <form onSubmit={handleCreate} className="space-y-3">
              <div className="field">
                <label>Table Number / Label</label>
                <input className="inp" required placeholder="T7" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} />
              </div>
              <div className="field">
                <label>Seat Capacity</label>
                <input className="inp" type="number" min="1" max="30" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
              </div>
              <div className="field">
                <label>Floor / Zone</label>
                <input className="inp" value={floor} onChange={(e) => setFloor(e.target.value)} />
              </div>
              <button type="submit" className="btn primary btn-block">
                <Icon name="plus" size={16} /> Add Table
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

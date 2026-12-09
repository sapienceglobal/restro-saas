"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, orderAPI, posAPI } from "@/lib/api";

export default function PosOrdersAndDrawerLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openingFloat, setOpeningFloat] = useState(250);
  const [selectedReceipt, setSelectedReceipt] = useState(null);

  const load = async () => {
    try {
      const res = await orderAPI.getMerchantOrders();
      setOrders(res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load POS orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    const saved = typeof window !== "undefined" ? Number(window.localStorage.getItem("sapience_pos_register_float") || 250) : 250;
    setOpeningFloat(Number.isFinite(saved) ? saved : 250);
    if (!s) {
      setLoading(false);
      router.replace("/pos/pos-login");
      return;
    }
    load();
  }, [router]);

  const summary = useMemo(() => {
    let cashTotal = 0;
    let cardTotal = 0;
    let voidCount = 0;
    for (const o of orders) {
      if (o.status === "cancelled" || o.status === "failed") {
        voidCount += 1;
        continue;
      }
      const amt = Number(o.total || 0);
      if (o.paymentMethod === "cash") cashTotal += amt;
      else cardTotal += amt;
    }
    return {
      cashTotal: Number(cashTotal.toFixed(2)),
      cardTotal: Number(cardTotal.toFixed(2)),
      expectedDrawer: Number((openingFloat + cashTotal).toFixed(2)),
      voidCount,
    };
  }, [orders, openingFloat]);

  const handleVoid = async (orderId) => {
    try {
      await posAPI.voidOrder(orderId);
      toast?.("Order voided & cancelled");
      load();
    } catch (err) {
      toast?.(err.message || "Unable to void order");
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/pos/pos-login" className="btn primary">Open POS Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>POS Receipts, Voids &amp; Cash Drawer</h1>
          <div className="sub">Tenant: <code>{session.tenantId}</code> · Live Register Summary</div>
        </div>
        <div className="flex gap-2">
          <Link href="/pos/pos-order-builder" className="btn primary">Back to Register</Link>
          <button type="button" className="btn" onClick={load}>
            <Icon name="refresh" size={16} /> Refresh
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-6">
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Opening Float</div><div className="text-[24px] font-bold mt-1">${openingFloat.toFixed(2)}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Cash Sales</div><div className="text-[24px] font-bold mt-1">${summary.cashTotal.toFixed(2)}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Card / Digital Sales</div><div className="text-[24px] font-bold mt-1">${summary.cardTotal.toFixed(2)}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Expected Drawer Cash</div><div className="text-[24px] font-bold mt-1">${summary.expectedDrawer.toFixed(2)}</div></div></div>
      </div>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading register orders…</div>
        ) : orders.length === 0 ? (
          <div className="card-b text-center py-8">No orders recorded yet.</div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Source / Type</th>
                  <th>Customer</th>
                  <th>Payment</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o._id}>
                    <td><b>#{o.orderNumber || o._id.slice(-6)}</b></td>
                    <td className="capitalize">{o.orderSource || "web"} · {o.orderType} {o.tableNumber ? `(${o.tableNumber})` : ""}</td>
                    <td>{o.customerName || "Guest"}</td>
                    <td className="capitalize">{o.paymentMethod} ({o.paymentStatus})</td>
                    <td><b>${Number(o.total || 0).toFixed(2)}</b></td>
                    <td><span className={`badge ${o.status === "cancelled" ? "bad" : "ok"} capitalize`}>{o.status}</span></td>
                    <td className="num">
                      <div className="flex justify-end gap-2">
                        <button type="button" className="btn sm" onClick={() => setSelectedReceipt(o)}>Receipt</button>
                        {!["cancelled", "delivered", "picked_up", "failed"].includes(o.status) && (
                          <button type="button" className="btn sm" onClick={() => handleVoid(o._id)}>Void</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedReceipt && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15,23,42,.55)",
            display: "grid",
            placeItems: "center",
            zIndex: 60,
            padding: "16px",
          }}
        >
          <div className="card" style={{ width: "380px", maxWidth: "100%" }}>
            <div className="card-h">
              <h3>Receipt #{selectedReceipt.orderNumber || selectedReceipt._id.slice(-6)}</h3>
              <button type="button" className="btn sm" onClick={() => setSelectedReceipt(null)}>Close</button>
            </div>
            <div className="card-b space-y-2 text-sm2">
              {(selectedReceipt.items || []).map((it, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{it.quantity}× {it.name}</span>
                  <span>${Number(it.lineTotal || 0).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div className="flex justify-between"><span>Subtotal</span><span>${Number(selectedReceipt.subtotal || 0).toFixed(2)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>${Number(selectedReceipt.tax || 0).toFixed(2)}</span></div>
              <div className="flex justify-between font-bold text-md2"><span>Total</span><span>${Number(selectedReceipt.total || 0).toFixed(2)}</span></div>
              <button type="button" className="btn primary btn-block mt-3" onClick={() => window.print()}>Print Receipt</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

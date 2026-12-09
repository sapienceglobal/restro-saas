"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, orderAPI, platformAPI, posAPI } from "@/lib/api";
import { connectRestaurantSocket } from "@/lib/socket";

export default function OrderInboxLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    try {
      const res = await orderAPI.getMerchantOrders();
      setOrders(res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load orders");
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

    let cleanup = () => {};
    loadOrders();
    platformAPI
      .getMyStore()
      .then((res) => {
        const restId = res.data?.restaurant?._id || s.restaurantId;
        cleanup = connectRestaurantSocket({
          token: s.token,
          tenantId: s.tenantId,
          restaurantId: restId,
          onOrderEvent: () => loadOrders(),
        });
      })
      .catch(() => {});

    return () => cleanup();
  }, []);

  const handleAccept = async (id) => {
    try {
      await orderAPI.acceptOrder(id, 20);
      toast?.("Order accepted");
      loadOrders();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await orderAPI.updateStatus(id, status);
      toast?.(`Order marked ${status}`);
      loadOrders();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleCancel = async (id) => {
    try {
      await posAPI.voidOrder(id);
      toast?.("Order cancelled & refunded (if applicable)");
      setSelectedOrder(null);
      loadOrders();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const filteredOrders = useMemo(() => {
    if (filter === "all") return orders;
    if (filter === "completed") return orders.filter((o) => ["delivered", "picked_up", "completed"].includes(o.status));
    return orders.filter((o) => o.status === filter);
  }, [orders, filter]);

  if (!session) {
    return (
      <div className="card">
        <div className="card-b text-center p-8">
          <h3>Merchant Login Required</h3>
          <Link href="/merchant-login" className="btn primary mt-4">Sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Live Order Inbox &amp; Timeline</h1>
          <div className="sub">Real-time WebSocket orders for tenant <code>{session.tenantId}</code></div>
        </div>
        <button type="button" className="btn" onClick={loadOrders}>
          <Icon name="refresh" size={16} /> Refresh
        </button>
      </div>

      <div className="flex items-center gap-2 flex-wrap mb-4">
        {[
          ["all", "All Orders"],
          ["pending", "Pending"],
          ["accepted", "Accepted"],
          ["preparing", "Preparing"],
          ["ready", "Ready"],
          ["completed", "Completed"],
          ["cancelled", "Cancelled"],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`chip ${filter === id ? "on" : ""}`}
            onClick={() => setFilter(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading orders…</div>
        ) : filteredOrders.length === 0 ? (
          <div className="card-b text-center py-10">
            <b>No orders in this filter</b>
            <p className="text-sm2 text-ink-3 mt-1">Orders from your live storefront and POS appear here automatically.</p>
            <Link href={`/site/${session.tenantId}/homepage`} target="_blank" className="btn primary mt-4">
              Open Live Storefront
            </Link>
          </div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Customer</th>
                  <th>Source / Type</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((o) => (
                  <tr key={o._id}>
                    <td>
                      <button type="button" className="underline font-b" onClick={() => setSelectedOrder(o)}>
                        #{o.orderNumber || o._id.slice(-6)}
                      </button>
                    </td>
                    <td>
                      <div>{o.customerName || "Guest"}</div>
                      <div className="text-xs2 text-ink-3">{o.customerPhone}</div>
                    </td>
                    <td className="capitalize">{o.orderSource || "web"} · {o.orderType}{o.tableNumber ? ` (${o.tableNumber})` : ""}</td>
                    <td className="text-xs2">
                      {(o.items || []).map((it) => `${it.quantity}× ${it.name}`).join(", ")}
                    </td>
                    <td><b>${Number(o.total || 0).toFixed(2)}</b></td>
                    <td><span className={`badge ${o.status === "cancelled" ? "bad" : "ok"} capitalize`}>{o.status}</span></td>
                    <td className="num">
                      <div className="flex items-center justify-end gap-2">
                        {o.status === "pending" && (
                          <button type="button" className="btn sm primary" onClick={() => handleAccept(o._id)}>Accept</button>
                        )}
                        {["accepted", "pending"].includes(o.status) && (
                          <button type="button" className="btn sm" onClick={() => handleStatus(o._id, "preparing")}>Preparing</button>
                        )}
                        {o.status === "preparing" && (
                          <button type="button" className="btn sm" onClick={() => handleStatus(o._id, "ready")}>Ready</button>
                        )}
                        {o.status === "ready" && (
                          <button type="button" className="btn sm primary" onClick={() => handleStatus(o._id, o.orderType === "delivery" ? "delivered" : "picked_up")}>Complete</button>
                        )}
                        <button type="button" className="btn sm" onClick={() => setSelectedOrder(o)}>Details</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && (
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
          <div className="card" style={{ width: "520px", maxWidth: "100%", maxHeight: "88vh", overflowY: "auto" }}>
            <div className="card-h">
              <h3>Order #{selectedOrder.orderNumber || selectedOrder._id?.slice(-6)}</h3>
              <button type="button" className="btn sm" onClick={() => setSelectedOrder(null)}>Close</button>
            </div>
            <div className="card-b space-y-4 text-sm2">
              <div className="grid grid-cols-2 gap-2">
                <div><b>Customer:</b> {selectedOrder.customerName}</div>
                <div><b>Phone:</b> {selectedOrder.customerPhone}</div>
                <div><b>Type:</b> {selectedOrder.orderType}</div>
                <div><b>Payment:</b> {selectedOrder.paymentMethod} ({selectedOrder.paymentStatus})</div>
              </div>
              {selectedOrder.address && <div><b>Address:</b> {selectedOrder.address}</div>}

              <div>
                <b>Items</b>
                <div className="space-y-1 mt-1">
                  {(selectedOrder.items || []).map((it, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{it.quantity}× {it.name}</span>
                      <span>${Number(it.lineTotal || 0).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t pt-2 space-y-1">
                <div className="flex justify-between"><span>Subtotal</span><span>${Number(selectedOrder.subtotal || 0).toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>${Number(selectedOrder.tax || 0).toFixed(2)}</span></div>
                <div className="flex justify-between font-bold"><span>Total</span><span>${Number(selectedOrder.total || 0).toFixed(2)}</span></div>
              </div>

              {selectedOrder.statusUpdates?.length > 0 && (
                <div>
                  <b>Status Timeline</b>
                  <div className="space-y-1 mt-1 text-xs2">
                    {selectedOrder.statusUpdates.map((u, idx) => (
                      <div key={idx} className="flex justify-between text-ink-2">
                        <span className="capitalize">• {u.status} — {u.description}</span>
                        <span>{new Date(u.timestamp).toLocaleTimeString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!["cancelled", "delivered", "picked_up", "failed"].includes(selectedOrder.status) && (
                <button type="button" className="btn btn-block" onClick={() => handleCancel(selectedOrder._id)}>
                  Cancel &amp; Void Order
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

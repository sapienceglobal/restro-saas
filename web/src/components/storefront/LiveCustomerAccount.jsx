"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { customerAuthAPI, orderAPI } from "@/lib/api";
import { useToast } from "@/components/ui/interactive";
import { money as $ } from "@/lib/themes";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

const TRACKING_STEPS = [
  ["pending", "Placed"],
  ["accepted", "Accepted"],
  ["preparing", "Preparing"],
  ["ready", "Ready"],
  ["delivered", "Completed"],
];

export default function LiveCustomerAccount({ t, page }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const router = useRouter();

  const [trackedOrder, setTrackedOrder] = useState(cart?.lastOrder || null);
  const [orders, setOrders] = useState([]);
  const [profile, setProfile] = useState(cart?.customer?.user || null);
  const [newAddress, setNewAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const tenantId = cart?.tenantId;

  const refreshTrackedOrder = async (targetOrder) => {
    const o = targetOrder || trackedOrder || cart?.lastOrder;
    if (!o?._id || !tenantId) return;
    try {
      const res = await orderAPI.getOrderById(o._id, tenantId, o.trackingToken || "");
      const updated = res.data || res;
      setTrackedOrder(updated);
      cart?.saveLastOrder(updated);
    } catch {}
  };

  useEffect(() => {
    if (!cart || !tenantId) return;
    if (page === "live-order-tracking") {
      refreshTrackedOrder(cart.lastOrder);
      const timer = setInterval(() => refreshTrackedOrder(cart.lastOrder), 8000);
      return () => clearInterval(timer);
    }
    if (["order-history", "order-details", "reorder", "favorites"].includes(page)) {
      if (cart.customer?.token) {
        setLoading(true);
        orderAPI
          .getMyOrders(tenantId)
          .then((res) => setOrders(res.data || []))
          .catch(() => {})
          .finally(() => setLoading(false));
      } else if (cart.lastOrder) {
        setOrders([cart.lastOrder]);
      }
    }
    if (page === "profile-addresses" && cart.customer?.token) {
      customerAuthAPI
        .getMe(tenantId)
        .then((res) => setProfile(res.data || res.user || cart.customer.user))
        .catch(() => {});
    }
  }, [page, tenantId, cart?.customer?.token]);

  if (!cart) return null;

  if (page === "live-order-tracking") {
    const o = trackedOrder || cart.lastOrder;
    const stepIdx = Math.max(
      0,
      TRACKING_STEPS.findIndex(([id]) => id === (o?.status || "pending"))
    );
    return (
      <section className="sf-page">
        <div className="sf-in max-w-[780px] mx-auto">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <div className="lbl-up" style={{ color: "var(--t-pri)" }}>{t.name}</div>
              <h1 className="td text-[34px]">Live Order Tracking</h1>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" className="btn sm" onClick={() => refreshTrackedOrder(o)}>
                <Icon name="refresh" size={15} /> Refresh
              </button>
              <Go to="order-history" className="btn sm">Order History</Go>
            </div>
          </div>

          {!o ? (
            <div className="card">
              <div className="card-b text-center py-10">
                <h3>No active order to track</h3>
                <p className="mut mt-1">Place an order from {t.name} to watch real-time kitchen updates here.</p>
                <div className="mt-4"><Go as="button" to="menu-landing" className="btn primary">Order Online</Go></div>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-h">
                <h3>Order #{o.orderNumber || o._id?.slice(-6)}</h3>
                <span className="badge ok capitalize">{o.status || "pending"}</span>
              </div>
              <div className="card-b">
                <div className="grid grid-cols-5 gap-2 mob:grid-cols-1 mb-6">
                  {TRACKING_STEPS.map(([id, label], idx) => (
                    <div
                      key={id}
                      className="card text-center p-3"
                      style={{
                        borderColor: idx <= stepIdx ? "var(--t-pri)" : undefined,
                        background: idx <= stepIdx ? "color-mix(in srgb,var(--t-pri) 10%,transparent)" : undefined,
                      }}
                    >
                      <div className="text-xs2 font-b">{idx + 1}. {label}</div>
                    </div>
                  ))}
                </div>
                <div className="sumrow"><span className="mut">Service mode</span><b className="capitalize">{o.orderType}</b></div>
                <div className="sumrow"><span className="mut">Customer</span><span>{o.customerName}</span></div>
                <div className="sumrow tot"><span>Total</span><span>{$(o.total || 0)}</span></div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (page === "profile-addresses") {
    const u = profile || cart.customer?.user;
    return (
      <section className="sf-page">
        <div className="sf-in max-w-[780px] mx-auto">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <h1 className="td text-[34px]">Profile &amp; Saved Addresses</h1>
            <div className="flex items-center gap-2">
              <Go to="order-history" className="btn sm">Order History</Go>
              {u && (
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    cart.logoutCustomer();
                    toast?.("Signed out");
                    router.push(`/site/${tenantId}/homepage`);
                  }}
                >
                  Sign Out
                </button>
              )}
            </div>
          </div>

          {!u ? (
            <div className="card">
              <div className="card-b text-center py-10">
                <h3>Sign in to view your profile</h3>
                <div className="mt-4"><Go as="button" to="sign-in" className="btn primary">Sign In</Go></div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="card">
                <div className="card-h"><h3>{u.name}</h3><span className="badge ok">{u.loyaltyPoints || 0} pts</span></div>
                <div className="card-b text-sm2">
                  <div><b>Email:</b> {u.email}</div>
                  <div className="mt-1"><b>Phone:</b> {u.phone || "—"}</div>
                </div>
              </div>

              <div className="card">
                <div className="card-h"><h3>Saved Addresses</h3></div>
                <div className="card-b form">
                  <div className="flex gap-2">
                    <input className="inp flex-1" value={newAddress} onChange={(e) => setNewAddress(e.target.value)} placeholder="Add delivery address…" />
                    <button
                      type="button"
                      className="btn primary"
                      onClick={async () => {
                        if (!newAddress.trim()) return;
                        try {
                          const res = await customerAuthAPI.addAddress({ label: "Home", address: newAddress.trim(), isDefault: true }, tenantId);
                          setProfile((p) => ({ ...p, savedAddresses: res.data || res.savedAddresses || [] }));
                          setNewAddress("");
                          toast?.("Address saved");
                        } catch (err) {
                          toast?.(err.message);
                        }
                      }}
                    >
                      Save
                    </button>
                  </div>
                  {(u.savedAddresses || []).map((a) => (
                    <div key={a._id || a.address} className="srow">
                      <Icon name="pin" size={16} />
                      <div className="flex-1 text-sm2">{a.address}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="sf-page">
      <div className="sf-in max-w-[880px] mx-auto">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <div className="lbl-up" style={{ color: "var(--t-pri)" }}>{t.name}</div>
            <h1 className="td text-[34px]">Order History</h1>
          </div>
          <div className="flex items-center gap-2">
            <Go to="profile-addresses" className="btn sm">Profile &amp; Addresses</Go>
            <Go to="menu-landing" className="btn sm primary">New Order</Go>
          </div>
        </div>

        {loading ? (
          <div className="card"><div className="card-b">Loading orders…</div></div>
        ) : orders.length === 0 ? (
          <div className="card">
            <div className="card-b text-center py-10">
              <h3>No past orders found</h3>
              <div className="mt-4"><Go as="button" to="menu-landing" className="btn primary">Explore Menu</Go></div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {orders.map((o) => (
              <div key={o._id} className="card">
                <div className="card-b flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2">
                      <b>Order #{o.orderNumber || o._id?.slice(-6)}</b>
                      <span className="badge ok capitalize">{o.status}</span>
                    </div>
                    <div className="text-sm2 mut mt-1">
                      {(o.items || []).map((i) => `${i.quantity}× ${i.name}`).join(", ")} · <b>{$(o.total || 0)}</b>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => {
                        cart.saveLastOrder(o);
                        setTrackedOrder(o);
                        router.push(`/site/${tenantId}/live-order-tracking`);
                      }}
                    >
                      Track
                    </button>
                    <button
                      type="button"
                      className="btn sm primary"
                      onClick={() => {
                        cart.reorderFromPastOrder(o);
                        router.push(`/site/${tenantId}/cart`);
                      }}
                    >
                      Reorder
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

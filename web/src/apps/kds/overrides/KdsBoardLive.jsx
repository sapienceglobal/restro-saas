"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, kdsAPI, orderAPI, platformAPI } from "@/lib/api";
import { connectRestaurantSocket } from "@/lib/socket";

function formatElapsed(createdAt, nowMs) {
  if (!nowMs || !createdAt) return { mins: 0, label: "00:00" };
  const diffSec = Math.max(0, Math.floor((nowMs - new Date(createdAt).getTime()) / 1000));
  const mins = Math.floor(diffSec / 60);
  const secs = diffSec % 60;
  return {
    mins,
    label: `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`,
  };
}

export default function KdsBoardLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurant, setRestaurant] = useState(null);
  const [stations, setStations] = useState([]);
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState("ALL");
  const [socketConnected, setSocketConnected] = useState(false);
  const [nowMs, setNowMs] = useState(0);
  const [loading, setLoading] = useState(true);

  const loadAll = async (s) => {
    try {
      const storeRes = await platformAPI.getMyStore();
      const rest = storeRes.data?.restaurant;
      setRestaurant(rest);
      const restId = rest?._id || s?.restaurantId;

      const [ordRes, stRes, statRes] = await Promise.all([
        orderAPI.getMerchantOrders(),
        restId ? kdsAPI.getStations(restId).catch(() => ({ data: [] })) : Promise.resolve({ data: [] }),
        restId ? kdsAPI.getStats(restId).catch(() => ({ data: null })) : Promise.resolve({ data: null }),
      ]);
      setOrders(ordRes.data || []);
      setStations(stRes.data || []);
      setStats(statRes.data || null);
      return restId;
    } catch (err) {
      toast?.(err.message || "Failed to load KDS queue");
      return null;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      router.replace("/merchant-login");
      return;
    }

    let cleanupSocket = () => {};
    loadAll(s).then((restId) => {
      cleanupSocket = connectRestaurantSocket({
        token: s.token,
        tenantId: s.tenantId,
        restaurantId: restId,
        onConnectState: setSocketConnected,
        onOrderEvent: () => {
          loadAll(s);
        },
      });
    });

    const pollTimer = setInterval(() => loadAll(s), 10000);
    setNowMs(Date.now());
    const clockTimer = setInterval(() => setNowMs(Date.now()), 1000);

    return () => {
      cleanupSocket();
      clearInterval(pollTimer);
      clearInterval(clockTimer);
    };
  }, []);

  const handleAction = async (order, nextStatus) => {
    try {
      if (nextStatus === "accept_and_prep") {
        await orderAPI.acceptOrder(order._id, 15);
        await orderAPI.updateStatus(order._id, "preparing");
        toast?.(`Order #${order.orderNumber} firing on line`);
      } else {
        await orderAPI.updateStatus(order._id, nextStatus);
        toast?.(`Ticket #${order.orderNumber} -> ${nextStatus}`);
      }
      if (session) loadAll(session);
    } catch (err) {
      toast?.(err.message || "Failed to update ticket");
    }
  };

  const selectedStation = useMemo(
    () => stations.find((st) => st._id === activeTab) || null,
    [stations, activeTab]
  );

  const visibleOrders = useMemo(() => {
    if (activeTab === "READY") {
      return orders.filter((o) => o.status === "ready");
    }
    if (selectedStation) {
      if (selectedStation.stationType === "Expediter") {
        return orders.filter((o) => ["preparing", "ready"].includes(o.status));
      }
      const stationCats = (selectedStation.categories || []).map((c) => String(c).toLowerCase());
      return orders.filter((o) => {
        if (!["pending", "accepted", "preparing", "driver_assigned"].includes(o.status)) return false;
        if (stationCats.length === 0) return true;
        return (o.items || []).some((it) => stationCats.includes(String(it.category || "").toLowerCase()));
      });
    }
    return orders.filter((o) => ["pending", "accepted", "preparing", "driver_assigned"].includes(o.status));
  }, [orders, activeTab, selectedStation]);

  if (!session) {
    return (
      <div className="t-dark" style={{ height: "100%", minHeight: "600px", display: "grid", placeItems: "center" }}>
        <div className="card" style={{ maxWidth: "420px" }}>
          <div className="card-b text-center p-8">
            <h2>Kitchen Display Login Required</h2>
            <p className="text-sm2 text-ink-3 mt-1">Sign in with your merchant account to stream live kitchen tickets.</p>
            <Link href="/merchant-login" className="btn primary mt-4">Merchant Login</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="t-dark" style={{ height: "100%", minHeight: "640px" }}>
      <div className="kds">
        <div className="kds-top">
          <span className="logo">S</span>
          <div>
            <div className="b font-b text-md2">{restaurant?.name || session.name || "Kitchen Display"}</div>
            <div className="xs text-xs2 m text-ink-3">
              Tenant: <code>{session.tenantId}</code> · {selectedStation?.stationName || stations[0]?.stationCode || "KDS-HOT-01"}
            </div>
          </div>

          <div className="seg" role="tablist">
            <button
              type="button"
              role="tab"
              className={activeTab === "ALL" ? "on" : ""}
              onClick={() => setActiveTab("ALL")}
            >
              Active ({orders.filter((o) => ["pending", "accepted", "preparing", "driver_assigned"].includes(o.status)).length})
            </button>
            <button
              type="button"
              role="tab"
              className={activeTab === "READY" ? "on" : ""}
              onClick={() => setActiveTab("READY")}
            >
              Ready / Bump ({orders.filter((o) => o.status === "ready").length})
            </button>
            {stations.slice(0, 3).map((st) => (
              <button
                key={st._id}
                type="button"
                role="tab"
                className={activeTab === st._id ? "on" : ""}
                onClick={() => setActiveTab(st._id)}
              >
                {st.stationName}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-3">
            <span className="flex items-center gap-1.5 sm text-sm2">
              <Icon name="timer" size={16} />
              {"Avg "}
              <b>{stats?.avgPrepTime || "00:00"}</b>
            </span>
            <span className={`badge ${socketConnected ? "ok" : ""}`}>
              {socketConnected ? "Live Socket" : "Polling"}
            </span>
            <Link href="/kds/kds-station-configuration" className="btn sm">
              <Icon name="gear" size={14} /> Config
            </Link>
            <Link href="/pos/pos-order-builder" className="btn sm primary">
              POS
            </Link>
          </div>
        </div>

        <div className="kds-cols">
          {loading ? (
            <div className="p-6 text-ink-3">Loading live kitchen tickets…</div>
          ) : visibleOrders.length === 0 ? (
            <div className="p-8 text-center" style={{ gridColumn: "1 / -1" }}>
              <h3>All caught up! Kitchen queue is clear.</h3>
              <p className="text-sm2 text-ink-3 mt-1">
                New POS or online orders will appear here automatically.
              </p>
            </div>
          ) : (
            visibleOrders.map((order) => {
              const elapsed = formatElapsed(order.createdAt, nowMs);
              const urgencyClass =
                order.status === "ready"
                  ? "done"
                  : elapsed.mins >= 15
                    ? "late"
                    : elapsed.mins >= 8
                      ? "warn"
                      : "";

              return (
                <div key={order._id} className={`tkt ${urgencyClass}`}>
                  <div className="tkt-h">
                    <div>
                      <div className="b font-b" style={{ fontSize: "18px" }}>
                        #{order.orderNumber || order._id.slice(-4)}
                      </div>
                      <div className="xs text-xs2 capitalize" style={{ opacity: ".85" }}>
                        {order.orderSource || "web"} · {order.orderType}
                        {order.tableNumber ? ` · Table ${order.tableNumber}` : ""}
                      </div>
                    </div>
                    <span className="tm">{elapsed.label}</span>
                  </div>

                  <div className="tkt-b">
                    {(order.items || []).map((item, idx) => (
                      <div key={idx} className="tkt-i">
                        <span className="q">{item.quantity}×</span>
                        <div className="f1 flex-1 min-w-0">
                          <div className="b font-b">{item.name}</div>
                          {item.selectedSize?.name && (
                            <div className="mods">Size: {item.selectedSize.name}</div>
                          )}
                          {item.addOns?.length > 0 && (
                            <div className="mods">+ {item.addOns.map((a) => a.name).join(", ")}</div>
                          )}
                          {item.specialInstructions && (
                            <div className="mods" style={{ color: "#FF7A6B" }}>
                              ⚠ {item.specialInstructions}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                    {order.specialInstructions && (
                      <div className="text-xs2 mt-2 p-2 rounded" style={{ background: "rgba(255,122,107,0.14)", color: "#FF9F94" }}>
                        Note: {order.specialInstructions}
                      </div>
                    )}
                  </div>

                  <div className="tkt-f">
                    {order.status === "pending" && (
                      <button
                        type="button"
                        className="btn sm primary flex-1"
                        onClick={() => handleAction(order, "accept_and_prep")}
                      >
                        <Icon name="check" size={15} /> Accept &amp; Fire
                      </button>
                    )}
                    {["accepted", "driver_assigned"].includes(order.status) && (
                      <button
                        type="button"
                        className="btn sm primary flex-1"
                        onClick={() => handleAction(order, "preparing")}
                      >
                        Start Preparing
                      </button>
                    )}
                    {order.status === "preparing" && (
                      <button
                        type="button"
                        className="btn sm primary flex-1"
                        onClick={() => handleAction(order, "ready")}
                      >
                        <Icon name="check" size={15} /> Bump Ready
                      </button>
                    )}
                    {order.status === "ready" && (
                      <>
                        <button
                          type="button"
                          className="btn sm flex-1"
                          onClick={() => handleAction(order, "preparing")}
                        >
                          <Icon name="undo" size={15} /> Recall
                        </button>
                        <button
                          type="button"
                          className="btn sm primary flex-1"
                          onClick={() => handleAction(order, order.orderType === "delivery" ? "delivered" : "picked_up")}
                        >
                          Complete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

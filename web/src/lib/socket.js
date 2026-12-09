"use client";

import { io } from "socket.io-client";

export function getApiOrigin() {
  const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050/api";
  return apiBase.replace(/\/api\/?$/, "");
}

export function connectRestaurantSocket({
  token,
  tenantId,
  restaurantId,
  onOrderEvent,
  onTableEvent,
  onConnectState,
}) {
  if (typeof window === "undefined") return () => {};

  const origin = getApiOrigin();
  const socket = io(origin, {
    transports: ["websocket", "polling"],
    auth: {
      ...(token ? { token } : {}),
      ...(tenantId ? { tenantId } : {}),
    },
    extraHeaders: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(tenantId ? { "x-tenant-id": tenantId } : {}),
    },
  });

  const joinRoom = () => {
    onConnectState?.(true);
    if (restaurantId) {
      socket.emit("join_restaurant", restaurantId);
    }
  };

  socket.on("connect", joinRoom);
  socket.on("disconnect", () => onConnectState?.(false));

  const handleOrder = (payload) => onOrderEvent?.(payload);
  const handleTable = (payload) => onTableEvent?.(payload);

  socket.on("new_order", handleOrder);
  socket.on("order_updated", handleOrder);
  socket.on("order_cancelled", handleOrder);
  socket.on("table_update", handleTable);

  return () => {
    socket.off("connect", joinRoom);
    socket.off("new_order", handleOrder);
    socket.off("order_updated", handleOrder);
    socket.off("order_cancelled", handleOrder);
    socket.off("table_update", handleTable);
    socket.disconnect();
  };
}

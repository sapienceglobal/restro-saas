"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useToast } from "@/components/ui/interactive";
import { getCustomerSession, setCustomerSession } from "@/lib/api";
import { DEFAULT_THEME, getTheme } from "@/lib/themes";

const StorefrontCartContext = createContext(null);

function makeLineKey(item, opts = {}) {
  const base = item._id || item.n;
  const size = opts.selectedSize?.name || item.selectedSize?.name || "";
  const spice = opts.selectedSpiceLevel || item.selectedSpiceLevel || "";
  const addons = (opts.addOns || item.addOns || []).map((a) => a.name).sort().join(",");
  if (!size && !spice && !addons) return base;
  return `${base}__${size}__${spice}__${addons}`;
}

export function StorefrontCartProvider({ tenantId, restaurantId, restaurantName, children }) {
  const storageKey = `sapience_cart_${tenantId}`;
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [orderType, setOrderType] = useState("delivery");
  const [tableNumber, setTableNumberState] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const [lastReservation, setLastReservation] = useState(null);
  const [lastCatering, setLastCatering] = useState(null);
  const [customer, setCustomerState] = useState(null);
  const [pendingAuth, setPendingAuthState] = useState(null);
  const [selectedDish, setSelectedDish] = useState(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) setItems(JSON.parse(saved));
      const savedTbl = window.localStorage.getItem(`${storageKey}_table`);
      if (savedTbl) setTableNumberState(savedTbl);
      const savedFavs = window.localStorage.getItem(`${storageKey}_favs`);
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      const savedOrder = window.localStorage.getItem(`${storageKey}_last_order`);
      if (savedOrder) setLastOrder(JSON.parse(savedOrder));
      const savedRes = window.localStorage.getItem(`${storageKey}_last_reservation`);
      if (savedRes) setLastReservation(JSON.parse(savedRes));
      const savedCat = window.localStorage.getItem(`${storageKey}_last_catering`);
      if (savedCat) setLastCatering(JSON.parse(savedCat));
      const savedPending = window.sessionStorage.getItem(`${storageKey}_pending_auth`);
      if (savedPending) setPendingAuthState(JSON.parse(savedPending));
      const cust = getCustomerSession(tenantId);
      if (cust) setCustomerState(cust);
    } catch {}
  }, [storageKey, tenantId]);

  const setPendingAuth = (next) => {
    setPendingAuthState(next);
    try {
      if (next) window.sessionStorage.setItem(`${storageKey}_pending_auth`, JSON.stringify(next));
      else window.sessionStorage.removeItem(`${storageKey}_pending_auth`);
    } catch {}
  };

  const setTableNumber = (tbl) => {
    const clean = String(tbl || "").trim();
    setTableNumberState(clean);
    try {
      if (clean) window.localStorage.setItem(`${storageKey}_table`, clean);
      else window.localStorage.removeItem(`${storageKey}_table`);
    } catch {}
  };

  const toggleFavorite = (item) => {
    const key = String(item?._id || item?.n || "");
    if (!key) return;
    const exists = favorites.includes(key);
    const next = exists ? favorites.filter((k) => k !== key) : [...favorites, key];
    setFavorites(next);
    try {
      window.localStorage.setItem(`${storageKey}_favs`, JSON.stringify(next));
    } catch {}
    toast?.(exists ? `Removed ${item?.n || "dish"} from favorites` : `Saved ${item?.n || "dish"} to favorites`);
  };

  const persist = (next) => {
    setItems(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {}
  };

  const addItem = (item, opts = {}) => {
    if (!item) return;
    const qtyToAdd = Number(opts.qty || 1);
    const key = makeLineKey(item, opts);
    const selectedSize = opts.selectedSize || null;
    const selectedSpiceLevel = opts.selectedSpiceLevel || "";
    const addOns = Array.isArray(opts.addOns) ? opts.addOns : [];
    const specialInstructions = opts.specialInstructions || "";

    const baseOrSizePrice = selectedSize ? Number(selectedSize.price) : Number(item.p || 0);
    const addOnsSum = addOns.reduce((s, a) => s + Number(a.price || 0), 0);
    const unitPrice = Number((baseOrSizePrice + addOnsSum).toFixed(2));

    const existing = items.find((x) => (x.lineKey || x._id || x.n) === key);
    if (existing) {
      persist(items.map((x) => ((x.lineKey || x._id || x.n) === key ? { ...x, qty: x.qty + qtyToAdd } : x)));
    } else {
      persist([
        ...items,
        {
          lineKey: key,
          _id: item._id || null,
          n: item.n,
          p: unitPrice,
          img: item.img || "d1",
          qty: qtyToAdd,
          selectedSize,
          selectedSpiceLevel,
          addOns,
          specialInstructions,
        },
      ]);
    }
    toast?.(`Added ${item.n} to cart`);
  };

  const reorderFromPastOrder = (order) => {
    if (!order?.items?.length) return;
    const next = order.items.map((it) => ({
      lineKey: String(it.menuItemId || it.name),
      _id: it.menuItemId ? String(it.menuItemId) : null,
      n: it.name,
      p: Number(it.price || 0),
      img: "d1",
      qty: Number(it.quantity || 1),
    }));
    persist(next);
    toast?.(`Loaded ${next.length} item(s) into cart`);
  };

  const updateQty = (key, delta) => {
    const next = items
      .map((x) => ((x.lineKey || x._id || x.n) === key ? { ...x, qty: x.qty + delta } : x))
      .filter((x) => x.qty > 0);
    persist(next);
  };

  const clearCart = () => persist([]);

  const saveLastOrder = (order) => {
    setLastOrder(order);
    try {
      window.localStorage.setItem(`${storageKey}_last_order`, JSON.stringify(order));
    } catch {}
  };

  const saveLastReservation = (res) => {
    setLastReservation(res);
    try {
      window.localStorage.setItem(`${storageKey}_last_reservation`, JSON.stringify(res));
    } catch {}
  };

  const saveLastCatering = (inq) => {
    setLastCatering(inq);
    try {
      window.localStorage.setItem(`${storageKey}_last_catering`, JSON.stringify(inq));
    } catch {}
  };

  const loginCustomer = (session) => {
    const full = { ...session, tenantId };
    setCustomerState(full);
    setCustomerSession(tenantId, full);
  };

  const logoutCustomer = () => {
    setCustomerState(null);
    setCustomerSession(tenantId, null);
  };

  const totalCount = items.reduce((sum, x) => sum + x.qty, 0);
  const subtotal = items.reduce((sum, x) => sum + x.p * x.qty, 0);

  return (
    <StorefrontCartContext.Provider
      value={{
        tenantId,
        restaurantId,
        restaurantName,
        items,
        totalCount,
        subtotal,
        orderType,
        setOrderType,
        tableNumber,
        setTableNumber,
        favorites,
        toggleFavorite,
        selectedDish,
        setSelectedDish,
        addItem,
        reorderFromPastOrder,
        updateQty,
        clearCart,
        lastOrder,
        saveLastOrder,
        lastReservation,
        saveLastReservation,
        lastCatering,
        saveLastCatering,
        customer,
        loginCustomer,
        logoutCustomer,
        pendingAuth,
        setPendingAuth,
      }}
    >
      {children}
    </StorefrontCartContext.Provider>
  );
}

export function StorefrontThemeProvider({ children }) {
  const params = useParams();
  const themeId = String(params?.theme || DEFAULT_THEME);
  const theme = getTheme(themeId);
  return (
    <StorefrontCartProvider
      key={themeId}
      tenantId={`preview_${themeId}`}
      restaurantId={`preview_${themeId}`}
      restaurantName={theme?.name || "Restaurant"}
    >
      {children}
    </StorefrontCartProvider>
  );
}

export function useOptionalStorefrontCart() {
  return useContext(StorefrontCartContext);
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import {
  couponAPI,
  getMerchantSession,
  getPosStaffSession,
  menuAPI,
  platformAPI,
  posAPI,
  tableAPI,
} from "@/lib/api";
import { getTheme } from "@/lib/themes";
import { validatePhone, validateRequiredText } from "@/lib/validation";

function resolveDishImg(rawImg, themeImgFolder = "indian") {
  if (!rawImg) return `/img/themes/${themeImgFolder}/d1.jpg`;
  if (rawImg.startsWith("http") || rawImg.startsWith("/")) return rawImg;
  const cleanKey = rawImg.endsWith(".jpg") || rawImg.endsWith(".png") ? rawImg : `${rawImg}.jpg`;
  return `/img/themes/${themeImgFolder}/${cleanKey}`;
}

export default function PosOrderBuilderLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [staff, setStaff] = useState(null);
  const [store, setStore] = useState(null);
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [tables, setTables] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCat, setSelectedCat] = useState("ALL");
  const [search, setSearch] = useState("");
  const [orderType, setOrderType] = useState("dine_in");
  const [tableNumber, setTableNumber] = useState("T1");
  const [cart, setCart] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState("");
  const [customerName, setCustomerName] = useState("Walk-in Guest");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");

  const [modifierItem, setModifierItem] = useState(null);
  const [pickedSize, setPickedSize] = useState(null);
  const [pickedAddOns, setPickedAddOns] = useState([]);
  const [pickedSpice, setPickedSpice] = useState("Medium");
  const [itemNote, setItemNote] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  const loadData = async (s) => {
    setLoading(true);
    try {
      const storeRes = await platformAPI.getMyStore();
      const storeData = storeRes.data;
      setStore(storeData);
      const restId = storeData?.restaurant?._id || s?.restaurantId;
      if (restId) {
        const [menuRes, tblRes, cpnRes] = await Promise.all([
          menuAPI.getRestaurantMenu(restId, s.tenantId).catch(() => ({ data: {} })),
          tableAPI.list(restId).catch(() => ({ data: [] })),
          couponAPI.listMerchant().catch(() => ({ data: [] })),
        ]);
        const rawMenu = menuRes.data;
        if (Array.isArray(rawMenu)) {
          setCategories(rawMenu.map(({ items: _items, ...cat }) => cat));
          setItems(
            rawMenu.flatMap((cat) =>
              (cat.items || [])
                .filter((it) => it.isAvailable !== false)
                .map((it) => ({ ...it, categoryId: it.categoryId || cat._id }))
            )
          );
        } else {
          setCategories(rawMenu?.categories || []);
          setItems((rawMenu?.items || []).filter((it) => it.isAvailable !== false));
        }
        const tblList = tblRes.data || [];
        setTables(tblList);
        if (tblList.length > 0 && !tblList.some((t) => t.tableNumber === tableNumber)) {
          setTableNumber(tblList[0].tableNumber);
        }
        setCoupons((cpnRes.data || []).filter((c) => c.isActive !== false));
      }
    } catch (err) {
      toast?.(err.message || "Failed to load POS catalog");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    setStaff(getPosStaffSession());
    if (!s) {
      setLoading(false);
      router.replace("/pos/pos-login");
      return;
    }
    loadData(s);
  }, [router]);

  const themeObj = useMemo(
    () => getTheme(store?.tenant?.themeConfig?.themeId || "masala"),
    [store]
  );

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((it) => {
      if (selectedCat !== "ALL" && String(it.categoryId) !== selectedCat) return false;
      if (q && !String(it.name || "").toLowerCase().includes(q)) return false;
      return true;
    });
  }, [items, selectedCat, search]);

  const handleTileClick = (item) => {
    if (item.isAvailable === false) {
      toast?.(`${item.name} is marked unavailable`);
      return;
    }
    const hasCustomizations =
      (item.sizeVariations && item.sizeVariations.length > 0) ||
      (item.addOns && item.addOns.length > 0);
    if (hasCustomizations) {
      setModifierItem(item);
      setPickedSize(item.sizeVariations?.[0] || null);
      setPickedAddOns([]);
      setPickedSpice("Medium");
      setItemNote("");
      return;
    }
    addToCart(item, null, [], "");
  };

  const addToCart = (item, selectedSize, addOns, specialInstructions) => {
    const basePrice = Number(selectedSize?.price ?? item.effectivePrice ?? item.price ?? 0);
    const addOnSum = (addOns || []).reduce((s, a) => s + Number(a.price || 0), 0);
    const unitPrice = Number((basePrice + addOnSum).toFixed(2));
    const key = JSON.stringify({
      id: item._id,
      size: selectedSize?.name || "",
      addOns: (addOns || []).map((a) => a.name).sort(),
      note: specialInstructions || "",
    });

    setCart((prev) => {
      const idx = prev.findIndex((line) => line.key === key);
      if (idx !== -1) {
        return prev.map((line, i) => (i === idx ? { ...line, quantity: line.quantity + 1 } : line));
      }
      return [
        ...prev,
        {
          key,
          menuItemId: item._id,
          name: item.name,
          unitPrice,
          quantity: 1,
          selectedSize: selectedSize ? { name: selectedSize.name, price: Number(selectedSize.price) } : undefined,
          addOns: (addOns || []).map((a) => ({ name: a.name, price: Number(a.price) })),
          selectedSpiceLevel: pickedSpice || undefined,
          specialInstructions,
        },
      ];
    });
    toast?.(`Added ${item.name}`);
  };

  const confirmModifierAdd = () => {
    if (!modifierItem) return;
    addToCart(modifierItem, pickedSize, pickedAddOns, itemNote);
    setModifierItem(null);
  };

  const updateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, quantity: line.quantity + delta } : line))
        .filter((line) => line.quantity > 0)
    );
  };

  const subtotal = useMemo(
    () => Number(cart.reduce((s, l) => s + l.unitPrice * l.quantity, 0).toFixed(2)),
    [cart]
  );

  const taxRatePct = Number(store?.restaurant?.taxRate ?? 8.875);
  const servicePct = Number(store?.restaurant?.serviceCharge ?? 5);
  const estTax = Number((subtotal * (taxRatePct < 1 ? taxRatePct : taxRatePct / 100)).toFixed(2));
  const estService = Number((subtotal * (servicePct < 1 ? servicePct : servicePct / 100)).toFixed(2));
  const estTotal = Number((subtotal + estTax + estService).toFixed(2));

  const submitPosOrder = async (paymentMethod) => {
    if (!session || !store?.restaurant?._id) return;
    if (cart.length === 0) {
      toast?.("Add at least one item to the ticket");
      return;
    }
    if (orderType === "delivery") {
      const pErr = validatePhone(customerPhone, { required: true, label: "Customer phone" });
      if (pErr) {
        toast?.(pErr);
        return;
      }
      const addrErr = validateRequiredText(deliveryAddress, "Delivery address", 6, 200);
      if (addrErr) {
        toast?.(addrErr);
        return;
      }
    } else if (customerPhone.trim()) {
      const pErr = validatePhone(customerPhone, { required: false, label: "Customer phone" });
      if (pErr) {
        toast?.(pErr);
        return;
      }
    }

    setSubmitting(true);
    try {
      const payload = {
        restaurantId: store.restaurant._id,
        orderType,
        tableNumber: orderType === "dine_in" ? tableNumber : undefined,
        paymentMethod,
        markPaid: true,
        ...(paymentMethod === "credit_card" ? { stripePaymentIntentId: `pi_test_mock_pos_${Date.now()}` } : {}),
        customerName: customerName.trim() || "Walk-in Guest",
        ...(customerPhone.trim() ? { customerPhone: customerPhone.trim() } : {}),
        address: orderType === "delivery" ? deliveryAddress.trim() : store.restaurant.address,
        specialInstructions: orderNote.trim() || undefined,
        ...(selectedCoupon ? { couponCode: selectedCoupon } : {}),
        items: cart.map((line) => ({
          menuItemId: line.menuItemId,
          quantity: line.quantity,
          ...(line.selectedSize ? { selectedSize: line.selectedSize } : {}),
          ...(line.addOns?.length ? { addOns: line.addOns } : {}),
          ...(line.specialInstructions ? { specialInstructions: line.specialInstructions } : {}),
        })),
      };

      const res = await posAPI.placeOrder(payload);
      const created = res.data || res;
      setLastOrder(created);
      setCart([]);
      setSelectedCoupon("");
      setOrderNote("");
      toast?.(`Order #${created.orderNumber || ""} fired to Kitchen!`);
      loadData(session);
    } catch (err) {
      toast?.(err.message || "Failed to charge POS order");
    } finally {
      setSubmitting(false);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <h2>POS Terminal Not Paired</h2>
          <p className="text-ink-3 mt-1">Sign in on the POS Lock screen to load your restaurant menu and tables.</p>
          <Link href="/pos/pos-login" className="btn primary mt-4">Open POS Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: "100%", minHeight: "640px" }}>
      <div className="pos" style={{ position: "relative" }}>
        <nav className="pos-rail">
          <span className="logo" style={{ marginBottom: "14px" }}>S</span>
          <Link href="/pos/pos-order-builder" className="on">
            <Icon name="bag" size={22} /> Order
          </Link>
          <Link href="/merchant-admin/table-map">
            <Icon name="table" size={22} /> Tables
          </Link>
          <Link href="/pos/receipt-invoice">
            <Icon name="receipt" size={22} /> Orders
          </Link>
          <Link href="/kds/kds-station-queue">
            <Icon name="chef" size={22} /> KDS
          </Link>
          <Link href="/pos/cash-drawer-close">
            <Icon name="cash" size={22} /> Drawer
          </Link>
          <Link href="/pos/pos-login" style={{ marginTop: "auto" }}>
            <Icon name="logout" size={22} /> Lock
          </Link>
        </nav>

        <div className="pos-main">
          <div className="pos-top">
            <div className="f1 flex-1 min-w-0">
              <div className="b font-b text-md2">{store?.tenant?.name || session.name || "POS Register"}</div>
              <div className="xs text-xs2 m text-ink-3">
                Tenant: <code>{session.tenantId}</code> · Operator: {staff?.name || session.user?.name || "Owner"}
              </div>
            </div>
            <span className="badge ok">Live Sync</span>
            <div style={{ width: "240px" }} className="hide-m">
              <div className="inp-ic">
                <Icon name="search" size={17} />
                <input
                  className="inp"
                  placeholder="Search menu items..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="pos-body">
            <div className="chips mb-4">
              <button
                type="button"
                className={`chip ${selectedCat === "ALL" ? "on" : ""}`}
                style={{ height: "40px", padding: "0 16px" }}
                onClick={() => setSelectedCat("ALL")}
              >
                All ({items.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  type="button"
                  className={`chip ${selectedCat === String(cat._id) ? "on" : ""}`}
                  style={{ height: "40px", padding: "0 16px" }}
                  onClick={() => setSelectedCat(String(cat._id))}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="card"><div className="card-b">Loading live POS menu…</div></div>
            ) : filteredItems.length === 0 ? (
              <div className="card">
                <div className="card-b text-center py-8">
                  <b>No menu items match</b>
                  <p className="text-sm2 text-ink-3 mt-1">Clear search or add items in Merchant Admin.</p>
                </div>
              </div>
            ) : (
              <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(150px,1fr))" }}>
                {filteredItems.map((it) => (
                  <button
                    key={it._id}
                    type="button"
                    onClick={() => handleTileClick(it)}
                    className={`ptile text-left ${it.isAvailable === false ? "oos" : ""}`}
                  >
                    <div className="ph has-img">
                      <img src={resolveDishImg(it.image, themeObj.img)} alt={it.name} loading="lazy" />
                    </div>
                    <div className="sm text-sm2 b font-b" style={{ lineHeight: "1.25" }}>{it.name}</div>
                    <div className="flex items-center justify-between w-full mt-1">
                      <b className="sm text-sm2">${Number(it.effectivePrice ?? it.price ?? 0).toFixed(2)}</b>
                      {it.isAvailable === false && <span className="badge bad nd">86</span>}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <aside className="pos-ticket">
          <div className="tk-h">
            <div className="flex items-center justify-between">
              <div>
                <div className="b font-b text-md2">Current Ticket</div>
                <div className="xs text-xs2 m text-ink-3">
                  {orderType === "dine_in" ? `Dine-in · Table ${tableNumber}` : orderType === "pickup" ? "Counter Takeaway" : "POS Delivery"}
                </div>
              </div>
              {cart.length > 0 && (
                <button type="button" className="btn sm" onClick={() => setCart([])}>
                  Clear
                </button>
              )}
            </div>

            <div className="mt-3">
              <div className="seg seg-block" role="tablist">
                {[
                  { id: "dine_in", label: "Dine-in" },
                  { id: "pickup", label: "Takeaway" },
                  { id: "delivery", label: "Delivery" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    className={orderType === m.id ? "on" : ""}
                    onClick={() => setOrderType(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {orderType === "dine_in" && (
              <div className="mt-2">
                <select className="sel sm w-full" value={tableNumber} onChange={(e) => setTableNumber(e.target.value)}>
                  {tables.length === 0 ? (
                    <option value="T1">Table T1</option>
                  ) : (
                    tables.map((t) => (
                      <option key={t._id} value={t.tableNumber}>
                        {t.tableNumber} ({t.capacity} seats · {t.status})
                      </option>
                    ))
                  )}
                </select>
              </div>
            )}
          </div>

          <div className="tk-b">
            {cart.length === 0 ? (
              <div className="text-center py-8 text-ink-3 text-sm2">
                Tap menu tiles on the left to build an order.
              </div>
            ) : (
              cart.map((line) => (
                <div key={line.key} className="tkl">
                  <div className="flex items-center gap-1">
                    <button type="button" className="btn sm" onClick={() => updateQty(line.key, -1)}>-</button>
                    <span className="q">{line.quantity}</span>
                    <button type="button" className="btn sm" onClick={() => updateQty(line.key, 1)}>+</button>
                  </div>
                  <div className="f1 flex-1 min-w-0">
                    <div className="sm text-sm2 b font-b">{line.name}</div>
                    {(line.selectedSize || line.addOns?.length > 0 || line.specialInstructions) && (
                      <div className="xs text-xs2 m text-ink-3">
                        {[
                          line.selectedSize?.name,
                          ...(line.addOns || []).map((a) => `+${a.name}`),
                          line.specialInstructions,
                        ].filter(Boolean).join(" · ")}
                      </div>
                    )}
                  </div>
                  <b className="sm text-sm2 tnum">${(line.unitPrice * line.quantity).toFixed(2)}</b>
                </div>
              ))
            )}

            <div className="mt-3 space-y-2">
              <input
                className="inp sm w-full"
                placeholder="Guest name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                className="inp sm w-full"
                type="tel"
                placeholder={orderType === "delivery" ? "Customer phone *" : "Phone (optional)"}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
              {orderType === "delivery" && (
                <input
                  className="inp sm w-full"
                  placeholder="Delivery street address *"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                />
              )}
              {coupons.length > 0 && (
                <select className="sel sm w-full" value={selectedCoupon} onChange={(e) => setSelectedCoupon(e.target.value)}>
                  <option value="">No promo / discount</option>
                  {coupons.map((c) => (
                    <option key={c._id} value={c.code}>
                      {c.code} ({c.type === "percentage" ? `${c.value}%` : `$${c.value}`} off)
                    </option>
                  ))}
                </select>
              )}
              <input
                className="inp sm w-full"
                placeholder="Kitchen / ticket note (optional)"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
              />
            </div>
          </div>

          <div className="tk-f">
            <div className="sumrow sm text-sm2">
              <span className="text-ink-2">Subtotal</span>
              <span className="tnum">${subtotal.toFixed(2)}</span>
            </div>
            <div className="sumrow sm text-sm2">
              <span className="text-ink-2">Est. Tax &amp; Service</span>
              <span className="tnum">${(estTax + estService).toFixed(2)}</span>
            </div>
            <div className="sumrow tot">
              <span>Total (Est.)</span>
              <span>${estTotal.toFixed(2)}</span>
            </div>

            <div className="grid gap-2 grid-cols-2 mt-3">
              <button
                type="button"
                disabled={submitting || cart.length === 0}
                onClick={() => submitPosOrder("cash")}
                className="btn lg"
              >
                <Icon name="cash" size={16} />
                <span>{submitting ? "..." : "Cash Paid"}</span>
              </button>
              <button
                type="button"
                disabled={submitting || cart.length === 0}
                onClick={() => submitPosOrder("credit_card")}
                className="btn primary lg"
              >
                <span>{submitting ? "Sending..." : `Card $${estTotal.toFixed(2)}`}</span>
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Modifier / Size Selection Modal */}
      {modifierItem && (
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
          <div className="card" style={{ width: "440px", maxWidth: "100%" }}>
            <div className="card-h">
              <h3>{modifierItem.name}</h3>
              <button type="button" className="btn sm" onClick={() => setModifierItem(null)}>✕</button>
            </div>
            <div className="card-b space-y-4">
              {modifierItem.sizeVariations?.length > 0 && (
                <div>
                  <div className="text-xs2 font-b mb-2">Size / Portion</div>
                  <div className="flex flex-wrap gap-2">
                    {modifierItem.sizeVariations.map((sz) => (
                      <button
                        key={sz.name}
                        type="button"
                        className={`chip ${pickedSize?.name === sz.name ? "on" : ""}`}
                        onClick={() => setPickedSize(sz)}
                      >
                        {sz.name} (${Number(sz.price).toFixed(2)})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {modifierItem.addOns?.length > 0 && (
                <div>
                  <div className="text-xs2 font-b mb-2">Add-ons</div>
                  <div className="flex flex-wrap gap-2">
                    {modifierItem.addOns.map((ao) => {
                      const active = pickedAddOns.some((p) => p.name === ao.name);
                      return (
                        <button
                          key={ao.name}
                          type="button"
                          className={`chip ${active ? "on" : ""}`}
                          onClick={() =>
                            setPickedAddOns((prev) =>
                              active ? prev.filter((p) => p.name !== ao.name) : [...prev, ao]
                            )
                          }
                        >
                          {ao.name} (+${Number(ao.price).toFixed(2)})
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="field">
                <label>Special Kitchen Note</label>
                <input
                  className="inp"
                  placeholder="No onions, extra crispy..."
                  value={itemNote}
                  onChange={(e) => setItemNote(e.target.value)}
                />
              </div>

              <button type="button" className="btn primary lg btn-block" onClick={confirmModifierAdd}>
                Add to Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Printable Receipt Modal */}
      {lastOrder && (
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
              <h3>POS Receipt #{lastOrder.orderNumber || lastOrder._id?.slice(-6)}</h3>
              <button type="button" className="btn sm" onClick={() => setLastOrder(null)}>Close</button>
            </div>
            <div className="card-b space-y-2 text-sm2">
              <div><b>Restaurant:</b> {lastOrder.restaurantName}</div>
              <div><b>Type:</b> {lastOrder.orderType} {lastOrder.tableNumber ? `(Table ${lastOrder.tableNumber})` : ""}</div>
              <div><b>Payment:</b> {lastOrder.paymentMethod} ({lastOrder.paymentStatus})</div>
              <hr />
              {(lastOrder.items || []).map((it, i) => (
                <div key={i} className="flex justify-between">
                  <span>{it.quantity}× {it.name}</span>
                  <span>${Number(it.lineTotal || 0).toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div className="flex justify-between font-bold text-md2">
                <span>Total Paid</span>
                <span>${Number(lastOrder.total || 0).toFixed(2)}</span>
              </div>
              <div className="flex gap-2 pt-3">
                <button type="button" className="btn flex-1" onClick={() => window.print()}>Print</button>
                <Link href="/kds/kds-station-queue" className="btn primary flex-1">Open KDS</Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

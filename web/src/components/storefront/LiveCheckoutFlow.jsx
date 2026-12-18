"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import Icon from "@/components/ui/Icon";
import { couponAPI, orderAPI, paymentAPI, platformAPI } from "@/lib/api";
import { useToast } from "@/components/ui/interactive";
import { money as $, timg } from "@/lib/themes";
import { validateEmail, validatePersonName, validatePhone, validateRequiredText } from "@/lib/validation";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";
import Go from "./Go";

const ENV_STRIPE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";

function StripeCardConfirmForm({ amount, onSuccess, onError, onCancel }) {
  const stripe = useStripe();
  const elements = useElements();
  const [confirming, setConfirming] = useState(false);

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setConfirming(true);
    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
      });
      if (error) {
        onError(error.message || "Card payment failed");
      } else if (paymentIntent?.status === "succeeded") {
        await onSuccess(paymentIntent.id);
      } else {
        onError("Payment did not complete. Please try again.");
      }
    } finally {
      setConfirming(false);
    }
  };

  return (
    <form onSubmit={handleConfirm} className="card mt-4">
      <div className="card-h">
        <h3>Complete Card Payment</h3>
        <span className="badge ok">Stripe Secure</span>
      </div>
      <div className="card-b">
        <PaymentElement />
        <div className="flex items-center gap-3 mt-4">
          <button type="button" className="btn" onClick={onCancel}>Back</button>
          <button type="submit" disabled={!stripe || confirming} className="btn primary lg flex-1 justify-center">
            {confirming ? "Processing Payment…" : `Pay ${$(amount)} & Place Order`}
          </button>
        </div>
      </div>
    </form>
  );
}

export default function LiveCheckoutFlow({ t, page }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();

  const [orderType, setOrderType] = useState(cart?.orderType || "delivery");
  const [tableNumber, setTableNumber] = useState(cart?.tableNumber || "");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("credit_card");
  const [tipPct, setTipPct] = useState(15);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [useLoyaltyPoints, setUseLoyaltyPoints] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [stripeSession, setStripeSession] = useState(null);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [stripePubKey, setStripePubKey] = useState(ENV_STRIPE_KEY);

  useEffect(() => {
    if (ENV_STRIPE_KEY) return;
    platformAPI
      .getPublicConfig()
      .then((res) => {
        const key = res?.data?.stripePublishableKey;
        if (key) setStripePubKey(key);
      })
      .catch(() => {});
  }, []);

  const stripePromise = useMemo(
    () => (stripePubKey ? loadStripe(stripePubKey) : null),
    [stripePubKey]
  );

  useEffect(() => {
    if (cart?.tableNumber && !tableNumber) {
      setTableNumber(cart.tableNumber);
      setOrderType("dine_in");
    }
  }, [cart?.tableNumber]);

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!customerName && u.name) setCustomerName(u.name);
    if (!customerEmail && u.email) setCustomerEmail(u.email);
    if (!customerPhone && u.phone) setCustomerPhone(u.phone);
    const defAddr = u.savedAddresses?.find((a) => a.isDefault) || u.savedAddresses?.[0];
    if (defAddr?.address) setAddress(defAddr.address);
  }, [cart?.customer]);

  if (!cart) return null;

  const live = t?._live || {};
  const baseDeliveryFee = Number(live.deliveryFee ?? 3.99);
  const taxPct = Number(live.taxRate ?? 8.875);
  const servicePct = Number(live.serviceCharge ?? 0);
  const minOrderAmt = Number(live.minOrderAmount ?? 0);

  const items = cart.items;
  const sub = cart.subtotal;
  const discount = Number(appliedCoupon?.discount || 0);
  const discountedSub = Math.max(0, sub - discount);
  const deliveryFee = orderType === "delivery" && items.length > 0 ? baseDeliveryFee : 0;
  const tax = +(discountedSub * (taxPct < 1 ? taxPct : taxPct / 100)).toFixed(2);
  const serviceCharge = +(discountedSub * (servicePct < 1 ? servicePct : servicePct / 100)).toFixed(2);
  const tip = +(sub * (tipPct / 100)).toFixed(2);
  const total = +(discountedSub + deliveryFee + tax + serviceCharge + tip).toFixed(2);

  if (page === "order-confirmation" || confirmedOrder) {
    const o = confirmedOrder || cart.lastOrder;
    return (
      <section className="sf-page">
        <div className="sf-in max-w-[760px] mx-auto">
          <div className="card">
            <div className="card-b text-center py-10 px-6">
              <div className="w-16 h-16 rounded-full mx-auto grid place-items-center text-white mb-4" style={{ background: "#16a34a" }}>
                <Icon name="check" size={30} />
              </div>
              <div className="lbl-up" style={{ color: "var(--t-pri)" }}>Order Confirmed</div>
              <h1 className="td text-[36px] mt-2">Thank you, {o?.customerName || "Guest"}!</h1>
              <p className="mut mt-2">
                Your order <b>#{o?.orderNumber || o?._id?.slice(-6) || "LIVE"}</b> has been sent directly to{" "}
                <b>{t.name}</b>&apos;s kitchen queue.
              </p>

              {o && (
                <div className="card mt-6 text-left">
                  <div className="card-h">
                    <h3>Order #{o.orderNumber || o._id}</h3>
                    <span className="badge ok capitalize">{o.status || "pending"}</span>
                  </div>
                  <div className="card-b">
                    <div className="sumrow"><span className="mut">Service mode</span><b className="capitalize">{o.orderType}</b></div>
                    <div className="sumrow"><span className="mut">Payment</span><span>{o.paymentMethod === "cash" ? "Pay at store / Cash" : "Card (Paid)"}</span></div>
                    {Number(o.discount || 0) > 0 && (
                      <div className="sumrow"><span className="mut">Promo discount</span><span style={{ color: "#15803d" }}>-{$(o.discount)}</span></div>
                    )}
                    <div className="sumrow tot"><span>Total</span><span>{$(o.total ?? total)}</span></div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-3 flex-wrap mt-6">
                <Go as="button" to="live-order-tracking" className="btn primary lg">
                  <Icon name="nav" size={16} /> Track Live Order Status
                </Go>
                <Go as="button" to="homepage" className="btn lg" onClick={() => setConfirmedOrder(null)}>
                  <Icon name="home" size={16} /> Back to {t.name}
                </Go>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    setError("");
    try {
      const res = await couponAPI.validate(
        {
          code: couponCode.trim(),
          cartValue: sub,
          restaurantId: cart.restaurantId,
        },
        cart.tenantId
      );
      setAppliedCoupon(res.data);
      toast?.(`Promo ${res.data.code} applied (-${$(res.data.discount)})`);
    } catch (err) {
      setAppliedCoupon(null);
      setError(err.message || "Invalid promo code");
    } finally {
      setCouponLoading(false);
    }
  };

  const buildOrderPayload = (paymentIntentId = null) => {
    const validMongoItems = items.filter((it) => it._id && /^[a-f0-9]{24}$/i.test(it._id));
    if (validMongoItems.length === 0) {
      throw new Error("Menu items are missing database IDs. Reload the storefront to sync live items.");
    }
    return {
      restaurantId: cart.restaurantId,
      items: validMongoItems.map((it) => ({
        menuItemId: it._id,
        quantity: it.qty,
        ...(it.selectedSize ? { selectedSize: it.selectedSize } : {}),
        ...(it.selectedSpiceLevel ? { selectedSpiceLevel: it.selectedSpiceLevel } : {}),
        ...(it.addOns?.length ? { addOns: it.addOns } : {}),
        ...(it.specialInstructions ? { specialInstructions: it.specialInstructions } : {}),
      })),
      orderType,
      ...(orderType === "dine_in" && tableNumber.trim() ? { tableNumber: tableNumber.trim() } : {}),
      paymentMethod,
      ...(paymentIntentId ? { stripePaymentIntentId: paymentIntentId } : {}),
      tip,
      useLoyaltyPoints,
      couponCode: appliedCoupon?.code || couponCode.trim() || undefined,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      address: orderType === "delivery" ? address.trim() : orderType === "dine_in" ? `Table ${tableNumber.trim()}` : "Pickup at restaurant",
      specialInstructions: notes.trim() || undefined,
      orderSource: "web",
    };
  };

  const finalizeOrder = async (paymentIntentId = null) => {
    const payload = buildOrderPayload(paymentIntentId);
    const res = await orderAPI.placeOrder(payload, cart.tenantId);
    const created = res.data || res;
    cart.saveLastOrder(created);
    cart.clearCart();
    setStripeSession(null);
    setConfirmedOrder(created);
    toast?.("Order placed successfully!");
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setError("");
    if (items.length === 0) {
      setError("Your cart is empty. Add at least one dish first.");
      return;
    }
    if (minOrderAmt > 0 && sub < minOrderAmt) {
      setError(`Minimum order amount for ${t.name} is ${$(minOrderAmt)}. Add ${$(minOrderAmt - sub)} more.`);
      return;
    }
    const fieldErr =
      validatePersonName(customerName, "Full Name") ||
      validatePhone(customerPhone, { required: true, label: "Phone Number" }) ||
      validateEmail(customerEmail) ||
      (orderType === "delivery" ? validateRequiredText(address, "Delivery Address", 6, 200) : null) ||
      (orderType === "dine_in" ? validateRequiredText(tableNumber, "Table Number", 1, 12) : null);
    if (fieldErr) {
      setError(fieldErr);
      return;
    }

    setSubmitting(true);
    try {
      if (paymentMethod === "cash") {
        await finalizeOrder(null);
        return;
      }

      const intentRes = await paymentAPI.createIntent(buildOrderPayload(), cart.tenantId);
      const mode = intentRes.mode || intentRes.data?.mode;
      const clientSecret = intentRes.clientSecret || intentRes.data?.clientSecret;
      const paymentIntentId = intentRes.paymentIntentId || intentRes.data?.paymentIntentId;

      if (mode === "stripe" && clientSecret && stripePromise) {
        setStripeSession({ clientSecret, amount: intentRes.verifiedAmount || total });
      } else {
        await finalizeOrder(paymentIntentId || `pi_test_mock_${Date.now()}`);
      }
    } catch (err) {
      setError(err.message || "Could not place order. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="sf-page">
      <div className="sf-in">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-6">
          <div>
            <div className="lbl-up" style={{ color: "var(--t-pri)" }}>{t.name} · Live Checkout</div>
            <h1 className="td text-[38px] mt-1">{page === "cart" ? "Your Cart & Checkout" : "Complete Your Order"}</h1>
          </div>
          <div className="flex items-center gap-2">
            {!cart.customer?.user && (
              <Go to="sign-in" className="btn">
                <Icon name="user" size={16} /> Sign in to earn loyalty
              </Go>
            )}
            <Go to="menu-landing" className="btn">
              <Icon name="arrowL" size={16} /> Browse Menu
            </Go>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="card">
            <div className="card-b text-center py-12">
              <Icon name="cart" size={36} />
              <h3 className="mt-3 text-[20px] font-bold">Your cart is empty</h3>
              <p className="mut mt-1">Explore {t.name}&apos;s menu and add dishes to place an order.</p>
              <div className="mt-5">
                <Go as="button" to="menu-landing" className="btn primary lg">Browse Menu</Go>
              </div>
            </div>
          </div>
        ) : stripeSession && stripePromise ? (
          <div className="max-w-[600px] mx-auto">
            {error && (
              <div className="card mb-4" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
                <div className="card-b text-[#991b1b]">{error}</div>
              </div>
            )}
            <Elements stripe={stripePromise} options={{ clientSecret: stripeSession.clientSecret }}>
              <StripeCardConfirmForm
                amount={stripeSession.amount}
                onSuccess={async (piId) => {
                  try {
                    await finalizeOrder(piId);
                  } catch (err) {
                    setError(err.message);
                  }
                }}
                onError={(msg) => setError(msg)}
                onCancel={() => setStripeSession(null)}
              />
            </Elements>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="sf-2col">
            <div className="flex flex-col gap-4">
              {error && (
                <div className="card" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
                  <div className="card-b flex items-center gap-2 text-[#991b1b]">
                    <Icon name="alert" size={18} />
                    <b>{error}</b>
                  </div>
                </div>
              )}

              <div className="card">
                <div className="card-h"><h3>1. Service Mode</h3></div>
                <div className="card-b">
                  <div className="svc-sw">
                    <button type="button" className={orderType === "delivery" ? "on" : ""} onClick={() => setOrderType("delivery")}>
                      <Icon name="truck" size={16} /> Delivery
                    </button>
                    <button type="button" className={orderType === "pickup" ? "on" : ""} onClick={() => setOrderType("pickup")}>
                      <Icon name="bag" size={16} /> Pickup
                    </button>
                    {live.acceptsDineIn !== false && (
                      <button type="button" className={orderType === "dine_in" ? "on" : ""} onClick={() => setOrderType("dine_in")}>
                        <Icon name="utensils" size={16} /> Dine-In
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-h"><h3>2. Contact &amp; {orderType === "delivery" ? "Delivery" : orderType === "dine_in" ? "Table" : "Pickup"} Details</h3></div>
                <div className="card-b form">
                  <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                    <div className="field">
                      <label>Full Name *</label>
                      <input className="inp" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your full name" />
                    </div>
                    <div className="field">
                      <label>Phone Number *</label>
                      <input className="inp" type="tel" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="+1 555 234 5678" />
                    </div>
                  </div>
                  <div className="field">
                    <label>Email * (for receipt &amp; order tracking)</label>
                    <input className="inp" type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="you@example.com" />
                  </div>
                  {orderType === "delivery" && (
                    <div className="field">
                      <label>Delivery Address *</label>
                      <input className="inp" required minLength={6} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street address, Apt/Suite, City, Postal code" />
                    </div>
                  )}
                  {orderType === "dine_in" && (
                    <div className="field">
                      <label>Table Number *</label>
                      <input className="inp" required value={tableNumber} onChange={(e) => setTableNumber(e.target.value)} placeholder="e.g. T1" />
                    </div>
                  )}
                  <div className="field">
                    <label>Kitchen / Delivery Instructions</label>
                    <textarea className="inp" rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Extra napkins, spice note, ring doorbell..." />
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-h"><h3>3. Payment Method</h3></div>
                <div className="card-b flex flex-col gap-3">
                  <label className="srow cursor-pointer">
                    <input type="radio" name="pm" checked={paymentMethod === "credit_card"} onChange={() => setPaymentMethod("credit_card")} />
                    <Icon name="card" size={18} />
                    <div className="flex-1">
                      <b>Credit / Debit Card ({stripePromise ? "Stripe" : "Instant Sandbox"})</b>
                      <div className="text-xs2 mut">
                        {stripePromise ? "Encrypted Stripe PaymentElement checkout" : "Uses verified sandbox payment intent"}
                      </div>
                    </div>
                  </label>
                  <label className="srow cursor-pointer">
                    <input type="radio" name="pm" checked={paymentMethod === "apple_pay"} onChange={() => setPaymentMethod("apple_pay")} />
                    <Icon name="phone" size={18} />
                    <div className="flex-1">
                      <b>Apple Pay / Google Pay ({stripePromise ? "Stripe Express" : "Instant Sandbox"})</b>
                      <div className="text-xs2 mut">Fast digital wallet checkout</div>
                    </div>
                  </label>
                  <label className="srow cursor-pointer">
                    <input type="radio" name="pm" checked={paymentMethod === "cash"} onChange={() => setPaymentMethod("cash")} />
                    <Icon name="cash" size={18} />
                    <div className="flex-1">
                      <b>{orderType === "delivery" ? "Cash / Pay on Delivery" : "Cash / Pay at Counter"}</b>
                      <div className="text-xs2 mut">Pay directly when you receive your order</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="card sf-side">
              <div className="card-h">
                <h3>Order Summary</h3>
                <span className="text-sm2 mut">{items.reduce((a, b) => a + b.qty, 0)} items</span>
              </div>
              <div className="card-b">
                {items.map((m) => {
                  const key = m.lineKey || m._id || m.n;
                  const src = m.img && (m.img.startsWith("http") || m.img.startsWith("/")) ? m.img : timg(t, m.img || "d1");
                  return (
                    <div className="lrow" key={key}>
                      <div className="pimg" style={{ width: 48, height: 48, borderRadius: 10 }}>
                        <img src={src} alt={m.n} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm2 font-b trunc">{m.n}</div>
                        <div className="text-xs2 mut">
                          {$(m.p)} each
                          {m.selectedSize?.name ? ` · ${m.selectedSize.name}` : ""}
                          {m.selectedSpiceLevel ? ` · ${m.selectedSpiceLevel}` : ""}
                          {m.addOns?.length ? ` · +${m.addOns.map((a) => a.name).join(", ")}` : ""}
                        </div>
                      </div>
                      <span className="stp">
                        <button type="button" onClick={() => cart.updateQty(key, -1)}><Icon name="minus" size={14} /></button>
                        <span>{m.qty}</span>
                        <button type="button" onClick={() => cart.updateQty(key, 1)}><Icon name="plus" size={14} /></button>
                      </span>
                    </div>
                  );
                })}

                {Number(cart.customer?.user?.loyaltyPoints || 0) > 0 && (
                  <label className="srow mb-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={useLoyaltyPoints}
                      onChange={(e) => setUseLoyaltyPoints(e.target.checked)}
                    />
                    <span className="text-sm2">
                      Redeem Loyalty Points (<b>{cart.customer.user.loyaltyPoints} pts</b> available)
                    </span>
                  </label>
                )}

                <div className="dvd" />

                <div className="field mb-3">
                  <label>Tip</label>
                  <div className="flex gap-2">
                    {[0, 10, 15, 20].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        className={`chip ${tipPct === pct ? "on" : ""}`}
                        onClick={() => setTipPct(pct)}
                      >
                        {pct === 0 ? "No tip" : `${pct}%`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="field mb-3">
                  <label>Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      className="inp flex-1"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder={t.promo?.code || "WELCOME15"}
                    />
                    <button type="button" disabled={couponLoading} className="btn sm" onClick={handleApplyCoupon}>
                      {couponLoading ? "…" : "Apply"}
                    </button>
                  </div>
                  {appliedCoupon && (
                    <div className="text-xs2 mt-1" style={{ color: "#15803d" }}>
                      Applied <b>{appliedCoupon.code}</b>: -{$(appliedCoupon.discount)}
                    </div>
                  )}
                </div>

                <div className="sumrow"><span className="mut">Subtotal</span><span>{$(sub)}</span></div>
                {discount > 0 && (
                  <div className="sumrow"><span className="mut">Promo ({appliedCoupon?.code})</span><span style={{ color: "#15803d" }}>-{$(discount)}</span></div>
                )}
                {deliveryFee > 0 && <div className="sumrow"><span className="mut">Delivery fee</span><span>{$(deliveryFee)}</span></div>}
                {serviceCharge > 0 && <div className="sumrow"><span className="mut">Service fee</span><span>{$(serviceCharge)}</span></div>}
                <div className="sumrow"><span className="mut">Tax</span><span>{$(tax)}</span></div>
                {tip > 0 && <div className="sumrow"><span className="mut">Tip ({tipPct}%)</span><span>{$(tip)}</span></div>}
                <div className="sumrow tot"><span>Total</span><span>{$(total)}</span></div>

                <button type="submit" disabled={submitting} className="btn primary lg w-full mt-4 justify-center">
                  {submitting ? "Processing…" : `Place Order · ${$(total)}`}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

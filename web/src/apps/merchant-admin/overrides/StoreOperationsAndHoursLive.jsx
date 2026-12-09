"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { getMerchantSession, restaurantSettingsAPI } from "@/lib/api";
import { validateMoney, validatePhone, validateRequiredText } from "@/lib/validation";

const DAYS = [
  ["monday", "Monday"],
  ["tuesday", "Tuesday"],
  ["wednesday", "Wednesday"],
  ["thursday", "Thursday"],
  ["friday", "Friday"],
  ["saturday", "Saturday"],
  ["sunday", "Sunday"],
];

export default function StoreOperationsAndHoursLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [restaurant, setRestaurant] = useState(null);
  const [hours, setHours] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const res = await restaurantSettingsAPI.getMy();
      const r = res.data || res;
      setRestaurant(r);
      const baseHours = {};
      for (const [k] of DAYS) {
        baseHours[k] = {
          open: r?.operatingHours?.[k]?.open || "09:00",
          close: r?.operatingHours?.[k]?.close || "22:00",
          isClosed: Boolean(r?.operatingHours?.[k]?.isClosed),
        };
      }
      setHours(baseHours);
    } catch (err) {
      toast?.(err.message || "Failed to load restaurant settings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (s) load();
    else setLoading(false);
  }, []);

  const handleSaveOps = async (e) => {
    e.preventDefault();
    if (!restaurant?._id) return;
    const err =
      validateRequiredText(restaurant.address, "Restaurant address", 4, 200) ||
      validatePhone(restaurant.phone, { required: false, label: "Phone number" }) ||
      validateMoney(restaurant.taxRate ?? 0, "Sales Tax Rate (%)", { min: 0, max: 35 }) ||
      validateMoney(restaurant.serviceCharge ?? 0, "Service Charge (%)", { min: 0, max: 25 }) ||
      validateMoney(restaurant.deliveryFee ?? 0, "Delivery Fee ($)", { min: 0, max: 100 }) ||
      validateMoney(restaurant.minimumOrder ?? 0, "Minimum Order ($)", { min: 0, max: 1000 }) ||
      validateMoney(restaurant.deliveryRadius ?? 1, "Delivery Radius", { min: 0, max: 100 }) ||
      validateMoney(restaurant.preparationTime ?? 15, "Prep Time (min)", { min: 5, max: 180 });
    if (err) {
      toast?.(err);
      return;
    }
    setSaving(true);
    try {
      await restaurantSettingsAPI.update(restaurant._id, {
        address: restaurant.address,
        phone: restaurant.phone,
        taxRate: Number(restaurant.taxRate ?? 8.875),
        serviceCharge: Number(restaurant.serviceCharge ?? 5),
        deliveryFee: Number(restaurant.deliveryFee ?? 3.99),
        packagingCharge: Number(restaurant.packagingCharge ?? 0.5),
        minimumOrder: Number(restaurant.minimumOrder ?? 0),
        deliveryRadius: Number(restaurant.deliveryRadius ?? 15),
        preparationTime: Number(restaurant.preparationTime ?? 20),
        acceptsOnlineOrders: Boolean(restaurant.acceptsOnlineOrders),
        acceptsPickup: Boolean(restaurant.acceptsPickup),
        acceptsDineIn: Boolean(restaurant.acceptsDineIn),
        autoAcceptOrders: Boolean(restaurant.autoAcceptOrders),
      });
      toast?.("Store operations & fees saved");
      load();
    } catch (err) {
      toast?.(err.message || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveHours = async () => {
    if (!restaurant?._id) return;
    setSaving(true);
    try {
      await restaurantSettingsAPI.updateHours(restaurant._id, hours);
      toast?.("Weekly operating hours updated");
      load();
    } catch (err) {
      toast?.(err.message || "Failed to save hours");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStore = async () => {
    if (!restaurant?._id) return;
    try {
      await restaurantSettingsAPI.toggleActive(restaurant._id);
      toast?.("Store online status updated");
      load();
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session || loading) {
    return (
      <div className="card">
        <div className="card-b p-8">{loading ? "Loading store operations…" : <Link href="/merchant-login" className="btn primary">Sign in</Link>}</div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Store Operations, Fees &amp; Operating Hours</h1>
          <div className="sub">Live configuration for <b>{restaurant?.name}</b> (<code>{session.tenantId}</code>)</div>
        </div>
        <button type="button" onClick={handleToggleStore} className={`btn ${restaurant?.isActive ? "primary" : ""}`}>
          <Icon name="store" size={16} />
          {restaurant?.isActive ? "Store Accepting Orders (Click to Pause)" : "Store Paused (Click to Resume)"}
        </button>
      </div>

      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1">
        <form onSubmit={handleSaveOps} className="card">
          <div className="card-h"><h3>Service Modes, Taxes &amp; Delivery Zones</h3></div>
          <div className="card-b space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="field">
                <label>Sales Tax Rate (%)</label>
                <input
                  className="inp"
                  type="number"
                  step="0.001"
                  value={restaurant?.taxRate ?? 8.875}
                  onChange={(e) => setRestaurant({ ...restaurant, taxRate: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Service Charge (%)</label>
                <input
                  className="inp"
                  type="number"
                  step="0.1"
                  value={restaurant?.serviceCharge ?? 5}
                  onChange={(e) => setRestaurant({ ...restaurant, serviceCharge: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Delivery Fee ($)</label>
                <input
                  className="inp"
                  type="number"
                  step="0.01"
                  value={restaurant?.deliveryFee ?? 3.99}
                  onChange={(e) => setRestaurant({ ...restaurant, deliveryFee: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Delivery Radius (miles)</label>
                <input
                  className="inp"
                  type="number"
                  step="0.5"
                  value={restaurant?.deliveryRadius ?? 15}
                  onChange={(e) => setRestaurant({ ...restaurant, deliveryRadius: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Minimum Order ($)</label>
                <input
                  className="inp"
                  type="number"
                  step="0.5"
                  value={restaurant?.minimumOrder ?? 0}
                  onChange={(e) => setRestaurant({ ...restaurant, minimumOrder: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Default Prep Time (min)</label>
                <input
                  className="inp"
                  type="number"
                  value={restaurant?.preparationTime ?? 20}
                  onChange={(e) => setRestaurant({ ...restaurant, preparationTime: e.target.value })}
                />
              </div>
            </div>

            <div className="dvd" />

            <div className="space-y-2 text-sm2">
              {[
                ["acceptsOnlineOrders", "Accept Online Delivery Orders"],
                ["acceptsPickup", "Accept Storefront / Counter Pickup"],
                ["acceptsDineIn", "Accept Dine-In QR & Table Orders"],
                ["autoAcceptOrders", "Auto-Accept Incoming Paid Orders"],
              ].map(([key, label]) => (
                <label key={key} className="srow">
                  <span>{label}</span>
                  <input
                    type="checkbox"
                    checked={Boolean(restaurant?.[key])}
                    onChange={(e) => setRestaurant({ ...restaurant, [key]: e.target.checked })}
                  />
                </label>
              ))}
            </div>

            <button type="submit" disabled={saving} className="btn primary btn-block">
              {saving ? "Saving…" : "Save Service & Fee Settings"}
            </button>
          </div>
        </form>

        <div className="card">
          <div className="card-h"><h3>Weekly Operating Hours</h3></div>
          <div className="card-b space-y-2">
            {DAYS.map(([key, label]) => (
              <div key={key} className="flex items-center justify-between gap-2 py-1 border-b border-black/5">
                <div className="w-28 text-sm2 font-b">{label}</div>
                <label className="flex items-center gap-1 text-xs2">
                  <input
                    type="checkbox"
                    checked={Boolean(hours[key]?.isClosed)}
                    onChange={(e) =>
                      setHours({ ...hours, [key]: { ...hours[key], isClosed: e.target.checked } })
                    }
                  />
                  Closed
                </label>
                <input
                  type="time"
                  className="inp sm"
                  disabled={Boolean(hours[key]?.isClosed)}
                  value={hours[key]?.open || "09:00"}
                  onChange={(e) => setHours({ ...hours, [key]: { ...hours[key], open: e.target.value } })}
                />
                <span className="text-xs2">to</span>
                <input
                  type="time"
                  className="inp sm"
                  disabled={Boolean(hours[key]?.isClosed)}
                  value={hours[key]?.close || "22:00"}
                  onChange={(e) => setHours({ ...hours, [key]: { ...hours[key], close: e.target.value } })}
                />
              </div>
            ))}
            <button type="button" disabled={saving} onClick={handleSaveHours} className="btn primary btn-block mt-3">
              {saving ? "Saving…" : "Save Weekly Hours"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

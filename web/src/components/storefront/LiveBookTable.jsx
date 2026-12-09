"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { reservationAPI } from "@/lib/api";
import { useToast } from "@/components/ui/interactive";
import { todayIsoLocal, validateEmail, validateNonPastDate, validatePersonName, validatePhone } from "@/lib/validation";
import { InfoHero } from "./kit";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

export default function LiveBookTable({ t, page }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();

  const [minDate, setMinDate] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("7:30 PM");
  const [partySize, setPartySize] = useState(4);
  const [location, setLocation] = useState("Main Dining Area");
  const [occasion, setOccasion] = useState("Dinner");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    const today = todayIsoLocal();
    setMinDate(today);
    const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
    setDate((prev) => prev || d.toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!customerName && u.name) setCustomerName(u.name);
    if (!customerEmail && u.email) setCustomerEmail(u.email);
    if (!customerPhone && u.phone) setCustomerPhone(u.phone);
  }, [cart?.customer]);

  if (!cart) return null;

  const activeBooking = confirmed || (page === "reservation-confirmed" ? cart.lastReservation : null);

  if (activeBooking) {
    return (
      <section className="sf-page">
        <div className="sf-in max-w-[680px] mx-auto">
          <div className="card text-center">
            <div className="card-b p-8">
              <div className="w-16 h-16 rounded-full mx-auto grid place-items-center text-white mb-4" style={{ background: "#16a34a" }}>
                <Icon name="check" size={28} />
              </div>
              <span className="badge ok">Reservation Request Received</span>
              <h1 className="td text-[34px] mt-3">Table Reserved at {t.name}</h1>
              <p className="mut mt-2">
                {activeBooking.customerName} · <b>{activeBooking.partySize} guests</b> on{" "}
                <b>{activeBooking.date}</b> at <b>{activeBooking.time}</b> ({activeBooking.location || "Main dining room"})
              </p>
              <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
                <Go as="button" to="homepage" className="btn primary" onClick={() => setConfirmed(null)}>Back to {t.name}</Go>
                <Go as="button" to="menu-landing" className="btn" onClick={() => setConfirmed(null)}>Browse Menu</Go>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const fieldErr =
      validateNonPastDate(date, "Reservation Date") ||
      validatePersonName(customerName, "Full Name") ||
      validatePhone(customerPhone, { required: true, label: "Phone" }) ||
      validateEmail(customerEmail, { required: false });
    if (fieldErr) {
      setError(fieldErr);
      return;
    }
    setSubmitting(true);
    try {
      const res = await reservationAPI.create(
        {
          restaurantId: cart.restaurantId,
          date,
          time,
          partySize: Number(partySize),
          location,
          occasion,
          specialRequests: specialRequests.trim(),
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim() || undefined,
        },
        cart.tenantId
      );
      const saved = res.data || res.reservation || res;
      cart.saveLastReservation(saved);
      setConfirmed(saved);
      toast?.("Reservation submitted!");
    } catch (err) {
      setError(err.message || "Unable to submit reservation");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <InfoHero
        t={t}
        kicker="Dine with us"
        title="Book a table"
        sub={`Instant table request at ${t.name} · ${t.addr}`}
        k="d3"
      />
      <section className="sf-page">
        <div className="sf-in max-w-[820px] mx-auto">
          <form onSubmit={handleSubmit} className="card">
            <div className="card-h"><h3>Reservation Details</h3></div>
            <div className="card-b form">
              {error && (
                <div className="card" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
                  <div className="card-b py-2 px-3 text-sm2 text-[#991b1b]">{error}</div>
                </div>
              )}
              <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Date *</label>
                  <input className="inp" type="date" min={minDate || undefined} required value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="field">
                  <label>Time Slot *</label>
                  <select className="sel" value={time} onChange={(e) => setTime(e.target.value)}>
                    {["12:30 PM", "1:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM"].map((slot) => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label>Party Size *</label>
                  <select className="sel" value={partySize} onChange={(e) => setPartySize(Number(e.target.value))}>
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Seating Area</label>
                  <select className="sel" value={location} onChange={(e) => setLocation(e.target.value)}>
                    <option value="Main Dining Area">Main Dining Area</option>
                    <option value="Indoor">Indoor</option>
                    <option value="Outdoor Seating">Outdoor Seating</option>
                    <option value="Private Room">Private Room</option>
                    <option value="Any">Any Available</option>
                  </select>
                </div>
                <div className="field">
                  <label>Occasion</label>
                  <select className="sel" value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                    <option>Dinner</option>
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Business</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Full Name *</label>
                  <input className="inp" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your full name" />
                </div>
                <div className="field">
                  <label>Phone *</label>
                  <input className="inp" type="tel" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="+1 555 234 5678" />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input className="inp" type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="you@example.com" />
                </div>
              </div>

              <div className="field">
                <label>Special Requests</label>
                <textarea className="inp" rows={2} maxLength={500} value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} placeholder="High chair, allergies, quiet table…" />
              </div>

              <button type="submit" disabled={submitting} className="btn primary lg justify-center">
                <Icon name="cal" size={17} />
                {submitting ? "Booking Table…" : "Confirm Table Reservation"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

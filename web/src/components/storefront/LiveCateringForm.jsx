"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cateringAPI } from "@/lib/api";
import { useToast } from "@/components/ui/interactive";
import { todayIsoLocal, validateEmail, validateMoney, validateNonPastDate, validatePersonName, validatePhone } from "@/lib/validation";
import { InfoHero } from "./kit";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

export default function LiveCateringForm({ t, page }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();

  const [minDate, setMinDate] = useState("");
  const [eventType, setEventType] = useState("Corporate Event");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState(50);
  const [packagePreference, setPackagePreference] = useState("Dinner Buffet");
  const [budgetRange, setBudgetRange] = useState("$1,500 – $3,000");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    setMinDate(todayIsoLocal());
    const d = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    setEventDate((prev) => prev || d.toISOString().slice(0, 10));
  }, []);

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!customerName && u.name) setCustomerName(u.name);
    if (!customerEmail && u.email) setCustomerEmail(u.email);
    if (!customerPhone && u.phone) setCustomerPhone(u.phone);
  }, [cart?.customer]);

  if (!cart) return null;

  const activeInquiry = submitted || (page === "quote-requested" ? cart.lastCatering : null);

  if (activeInquiry) {
    return (
      <section className="sf-page">
        <div className="sf-in max-w-[680px] mx-auto">
          <div className="card text-center">
            <div className="card-b p-8">
              <div className="w-16 h-16 rounded-full mx-auto grid place-items-center text-white mb-4" style={{ background: "#16a34a" }}>
                <Icon name="check" size={28} />
              </div>
              <span className="badge ok">Catering Quote Requested</span>
              <h1 className="td text-[34px] mt-3">Thank you, {activeInquiry.customerName}!</h1>
              <p className="mut mt-2">
                Our catering team at <b>{t.name}</b> received your <b>{activeInquiry.eventType}</b> inquiry for{" "}
                <b>{activeInquiry.guestCount} guests</b> on <b>{activeInquiry.eventDate}</b>.
              </p>
              <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
                <Go as="button" to="homepage" className="btn primary" onClick={() => setSubmitted(null)}>Back to {t.name}</Go>
                <Go as="button" to="menu-landing" className="btn" onClick={() => setSubmitted(null)}>Browse Menu</Go>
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
      validateNonPastDate(eventDate, "Event Date") ||
      validateMoney(guestCount, "Estimated Guests", { min: 10, max: 5000 }) ||
      validatePersonName(customerName, "Contact Name") ||
      validateEmail(customerEmail) ||
      validatePhone(customerPhone, { required: true, label: "Phone" });
    if (fieldErr) {
      setError(fieldErr);
      return;
    }
    setSubmitting(true);
    try {
      const res = await cateringAPI.createInquiry(
        {
          restaurantId: cart.restaurantId,
          eventType,
          eventDate,
          guestCount: Number(guestCount),
          packagePreference,
          budgetRange,
          additionalNotes: additionalNotes.trim(),
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          customerPhone: customerPhone.trim(),
        },
        cart.tenantId
      );
      const saved = res.data || res.inquiry || res;
      cart.saveLastCatering(saved);
      setSubmitted(saved);
      toast?.("Catering inquiry submitted!");
    } catch (err) {
      setError(err.message || "Could not submit catering inquiry");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <InfoHero
        t={t}
        kicker="Events & celebrations"
        title="Catering & Private Events"
        sub={`Custom ${t.cuisine} menus for weddings, corporate lunches, and private parties.`}
        k="d5"
      />
      <section className="sf-page">
        <div className="sf-in max-w-[820px] mx-auto">
          <form onSubmit={handleSubmit} className="card">
            <div className="card-h"><h3>Request a Catering Quote</h3></div>
            <div className="card-b form">
              {error && (
                <div className="card" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
                  <div className="card-b py-2 px-3 text-sm2 text-[#991b1b]">{error}</div>
                </div>
              )}

              <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Event Type *</label>
                  <select className="sel" value={eventType} onChange={(e) => setEventType(e.target.value)}>
                    <option>Corporate Event</option>
                    <option>Wedding / Reception</option>
                    <option>Birthday / Private Party</option>
                    <option>Family Gathering</option>
                  </select>
                </div>
                <div className="field">
                  <label>Event Date *</label>
                  <input className="inp" type="date" min={minDate || undefined} required value={eventDate} onChange={(e) => setEventDate(e.target.value)} />
                </div>
                <div className="field">
                  <label>Estimated Guests *</label>
                  <input className="inp" type="number" min={10} max={5000} required value={guestCount} onChange={(e) => setGuestCount(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Package Preference</label>
                  <select className="sel" value={packagePreference} onChange={(e) => setPackagePreference(e.target.value)}>
                    <option value="Dinner Buffet">Dinner Buffet</option>
                    <option value="Basic Package">Basic Package</option>
                    <option value="Premium Package">Premium Package</option>
                    <option value="Deluxe Package">Deluxe Package</option>
                    <option value="Lunch + High Tea">Lunch + High Tea</option>
                    <option value="Veg Deluxe">Veg Deluxe</option>
                    <option value="Special Feast">Special Feast</option>
                    <option value="Custom / Unsure">Custom / Unsure</option>
                  </select>
                </div>
                <div className="field">
                  <label>Estimated Budget</label>
                  <select className="sel" value={budgetRange} onChange={(e) => setBudgetRange(e.target.value)}>
                    <option>$500 – $1,500</option>
                    <option>$1,500 – $3,000</option>
                    <option>$3,000 – $7,500</option>
                    <option>$7,500+</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Contact Name *</label>
                  <input className="inp" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Your full name" />
                </div>
                <div className="field">
                  <label>Email *</label>
                  <input className="inp" type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="you@company.com" />
                </div>
                <div className="field">
                  <label>Phone *</label>
                  <input className="inp" type="tel" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="+1 555 234 5678" />
                </div>
              </div>

              <div className="field">
                <label>Menu Preferences &amp; Dietary Notes</label>
                <textarea className="inp" rows={3} maxLength={1000} value={additionalNotes} onChange={(e) => setAdditionalNotes(e.target.value)} placeholder="Vegetarian options, gluten-free trays, setup timing…" />
              </div>

              <button type="submit" disabled={submitting} className="btn primary lg justify-center">
                <Icon name="send" size={16} />
                {submitting ? "Submitting Inquiry…" : "Submit Catering Request"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

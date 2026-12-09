"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui";
import { useToast } from "@/components/ui/interactive";
import { contactAPI } from "@/lib/api";
import { validateEmail, validatePersonName, validatePhone, validateRequiredText } from "@/lib/validation";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";
import { InfoHero } from "./kit";

export default function LiveContactAndSupport({ t }) {
  const toast = useToast();
  const cart = useOptionalStorefrontCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const u = cart?.customer?.user;
    if (!u) return;
    if (!name && u.name) setName(u.name);
    if (!email && u.email) setEmail(u.email);
    if (!phone && u.phone) setPhone(u.phone);
  }, [cart?.customer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cart?.tenantId) return;
    setError("");
    const fieldErr =
      validatePersonName(name, "Full Name") ||
      validatePhone(phone, { required: false, label: "Phone" }) ||
      validateEmail(email) ||
      validateRequiredText(message, "Message", 10, 2000);
    if (fieldErr) {
      setError(fieldErr);
      return;
    }
    setSending(true);
    try {
      await contactAPI.submitPublic(
        {
          restaurantId: cart.restaurantId,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          inquiryType,
          subject: subject.trim() || "Website Inquiry",
          message: message.trim(),
        },
        cart.tenantId
      );
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      toast?.("Message delivered to restaurant team!");
    } catch (err) {
      toast?.(err.message || "Could not send message");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <InfoHero
        t={t}
        kicker="Direct to our restaurant desk"
        title="Contact & Support"
        sub="Questions, feedback, reservations or large events — submitted messages arrive directly in our live team inbox."
        k="d2"
      />
      <div className="sf-in py-8">
        <div className="sf-2col even" style={{ gap: 28 }}>
          <div className="card">
            <div className="card-b" style={{ padding: 28 }}>
              <h2 className="td text-[28px] mb-4">Send Us a Message</h2>
              {error && (
                <div className="card mb-4" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
                  <div className="card-b py-2 px-3 text-sm2 text-[#991b1b]">{error}</div>
                </div>
              )}
              {sent && (
                <div className="card mb-4" style={{ borderColor: "#16a34a", background: "#f0fdf4" }}>
                  <div className="card-b py-2 px-3 text-sm2">
                    Your inquiry has been saved to <b>{t.name}</b>’s Support Inbox. Our team will respond shortly.
                  </div>
                </div>
              )}
              <form onSubmit={handleSubmit} className="form space-y-3">
                <div className="grid grid-cols-2 gap-3 mob:grid-cols-1">
                  <div className="field">
                    <label>Full Name</label>
                    <input className="inp" required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Phone (optional)</label>
                    <input className="inp" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </div>
                </div>
                <div className="field">
                  <label>Email</label>
                  <input className="inp" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3 mob:grid-cols-1">
                  <div className="field">
                    <label>Topic</label>
                    <select className="sel" value={inquiryType} onChange={(e) => setInquiryType(e.target.value)}>
                      <option value="general">General Inquiry</option>
                      <option value="order">Order / Delivery</option>
                      <option value="reservation">Table Reservation</option>
                      <option value="catering">Catering &amp; Events</option>
                      <option value="feedback">Feedback</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Subject</label>
                    <input className="inp" placeholder="Quick summary" value={subject} onChange={(e) => setSubject(e.target.value)} />
                  </div>
                </div>
                <div className="field">
                  <label>Message (min 10 chars) *</label>
                  <textarea className="ta" rows={4} minLength={10} maxLength={2000} required value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>
                <button type="submit" disabled={sending} className="ll-btn p justify-center">
                  <Icon name="send" size={16} />
                  {sending ? "Sending…" : "Send Message"}
                </button>
              </form>
            </div>
          </div>

          <div className="card">
            <div className="card-b space-y-4" style={{ padding: 28 }}>
              <h3 className="td text-[24px]">Visit {t.name}</h3>
              <div><b>Address:</b> <div className="text-sm2 mut">{t.addr}</div></div>
              <div><b>Phone:</b> <div className="text-sm2 mut">{t.phone}</div></div>
              <div><b>Hours:</b> <div className="text-sm2 mut">{t.hours}</div></div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

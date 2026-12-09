"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { cateringAPI, getMerchantSession, platformAPI, reservationAPI } from "@/lib/api";

export default function ReservationsLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [tab, setTab] = useState("reservations");
  const [restaurantId, setRestaurantId] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async (s) => {
    try {
      const store = await platformAPI.getMyStore();
      const restId = store.data?.restaurant?._id || s.restaurantId;
      setRestaurantId(restId);
      const [resList, catList] = await Promise.all([
        reservationAPI.listMerchant(restId),
        cateringAPI.listMerchant(restId),
      ]);
      setReservations(resList.data || resList.reservations || []);
      setInquiries(catList.data || catList.inquiries || []);
    } catch (err) {
      toast?.(err.message || "Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) {
      setLoading(false);
      return;
    }
    loadAll(s);
  }, []);

  const updateResStatus = async (id, status) => {
    try {
      await reservationAPI.updateStatus(id, status);
      toast?.(`Reservation ${status}`);
      loadAll(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const updateCatStatus = async (id, status) => {
    try {
      await cateringAPI.updateStatus(id, status);
      toast?.(`Inquiry marked ${status}`);
      loadAll(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <h3>Merchant Login Required</h3>
          <Link href="/merchant-login" className="btn primary mt-4">Merchant Login</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Reservations &amp; Catering Inquiries</h1>
          <div className="sub">Live bookings submitted from <code>/site/{session.tenantId}/book-a-table</code> &amp; <code>/catering</code></div>
        </div>
        <button type="button" className="btn" onClick={() => loadAll(session)}>
          <Icon name="refresh" size={16} /> Refresh
        </button>
      </div>

      <div className="chips mb-4">
        <button type="button" className={`chip ${tab === "reservations" ? "on" : ""}`} onClick={() => setTab("reservations")}>
          Table Reservations ({reservations.length})
        </button>
        <button type="button" className={`chip ${tab === "catering" ? "on" : ""}`} onClick={() => setTab("catering")}>
          Catering Inquiries ({inquiries.length})
        </button>
      </div>

      {loading ? (
        <div className="card"><div className="card-b">Loading…</div></div>
      ) : tab === "reservations" ? (
        <div className="card">
          {reservations.length === 0 ? (
            <div className="card-b text-center py-8 text-ink-3">No table reservations yet.</div>
          ) : (
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Guest</th>
                    <th>Date &amp; Time</th>
                    <th>Party</th>
                    <th>Seating</th>
                    <th>Status</th>
                    <th className="num">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reservations.map((r) => (
                    <tr key={r._id}>
                      <td>
                        <b>{r.customerName}</b>
                        <div className="text-xs2 text-ink-3">{r.customerPhone} {r.customerEmail ? `· ${r.customerEmail}` : ""}</div>
                      </td>
                      <td>{r.date} · {r.time}</td>
                      <td>{r.partySize} guests</td>
                      <td>{r.location || "Main"}</td>
                      <td><span className={`badge ${r.status === "cancelled" ? "bad" : "ok"} capitalize`}>{r.status}</span></td>
                      <td className="num">
                        <div className="flex items-center justify-end gap-2">
                          {r.status === "pending" && (
                            <button type="button" className="btn sm primary" onClick={() => updateResStatus(r._id, "confirmed")}>Confirm</button>
                          )}
                          {r.status === "confirmed" && (
                            <button type="button" className="btn sm" onClick={() => updateResStatus(r._id, "seated")}>Seated</button>
                          )}
                          {["pending", "confirmed"].includes(r.status) && (
                            <button type="button" className="btn sm" onClick={() => updateResStatus(r._id, "cancelled")}>Cancel</button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div className="card">
          {inquiries.length === 0 ? (
            <div className="card-b text-center py-8 text-ink-3">No catering inquiries yet.</div>
          ) : (
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Client</th>
                    <th>Event</th>
                    <th>Guests</th>
                    <th>Budget</th>
                    <th>Status</th>
                    <th className="num">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.map((q) => (
                    <tr key={q._id}>
                      <td>
                        <b>{q.customerName}</b>
                        <div className="text-xs2 text-ink-3">{q.customerEmail} · {q.customerPhone}</div>
                      </td>
                      <td>{q.eventType} ({q.eventDate})</td>
                      <td>{q.guestCount}</td>
                      <td>{q.budgetRange || "—"}</td>
                      <td><span className="badge ok capitalize">{q.status}</span></td>
                      <td className="num">
                        <div className="flex items-center justify-end gap-2">
                          <button type="button" className="btn sm" onClick={() => updateCatStatus(q._id, "contacted")}>Contacted</button>
                          <button type="button" className="btn sm primary" onClick={() => updateCatStatus(q._id, "confirmed")}>Confirm</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { contactAPI, getMerchantSession } from "@/lib/api";

export default function SupportMessagesLive() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await contactAPI.listMerchant();
      setMessages(res.data || []);
    } catch (err) {
      toast?.(err.message || "Failed to load support messages");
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

  const setStatus = async (id, status) => {
    try {
      await contactAPI.updateStatus(id, status);
      toast?.(`Message marked ${status}`);
      load();
    } catch (err) {
      toast?.(err.message);
    }
  };

  const remove = async (id) => {
    try {
      await contactAPI.remove(id);
      toast?.("Message deleted");
      load();
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/merchant-login" className="btn primary">Sign in</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Customer Support Inbox</h1>
          <div className="sub">Live inquiries submitted from your storefront Contact Us page (<code>{session.tenantId}</code>)</div>
        </div>
        <button type="button" className="btn" onClick={load}>
          <Icon name="refresh" size={16} /> Refresh
        </button>
      </div>

      <div className="card">
        {loading ? (
          <div className="card-b">Loading messages…</div>
        ) : messages.length === 0 ? (
          <div className="card-b text-center py-10 text-ink-3">
            No customer inquiries yet. Messages submitted from your live storefront Contact Us page appear here immediately.
          </div>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Sender</th>
                  <th>Subject / Type</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th className="num">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m._id}>
                    <td>
                      <b>{m.name}</b>
                      <div className="text-xs2 text-ink-3">{m.email}{m.phone ? ` · ${m.phone}` : ""}</div>
                    </td>
                    <td>
                      <div>{m.subject || "General Inquiry"}</div>
                      <div className="text-xs2 text-ink-3 capitalize">{m.inquiryType || "general"}</div>
                    </td>
                    <td className="text-sm2" style={{ maxWidth: "360px" }}>{m.message}</td>
                    <td><span className={`badge ${m.status === "replied" ? "ok" : ""} capitalize`}>{m.status || "new"}</span></td>
                    <td className="num">
                      <div className="flex justify-end gap-2">
                        {m.status === "new" && (
                          <button type="button" className="btn sm" onClick={() => setStatus(m._id, "read")}>Mark Read</button>
                        )}
                        {m.status !== "replied" && (
                          <button type="button" className="btn sm primary" onClick={() => setStatus(m._id, "replied")}>Mark Replied</button>
                        )}
                        <button type="button" className="btn sm" onClick={() => remove(m._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

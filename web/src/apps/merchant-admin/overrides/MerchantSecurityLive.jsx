"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { auditAPI, authAPI, getMerchantSession, setMerchantSession } from "@/lib/api";

export default function MerchantSecurityLive() {
  const toast = useToast();
  const router = useRouter();
  const [session, setSession] = useState(null);
  const [me, setMe] = useState(null);
  const [qrData, setQrData] = useState(null);
  const [otpCode, setOtpCode] = useState("");
  const [disableCode, setDisableCode] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const loadAll = async (s) => {
    try {
      const [meRes, logRes, statRes] = await Promise.all([
        authAPI.getMe("merchant", s.tenantId),
        auditAPI.list(search ? `search=${encodeURIComponent(search)}` : "", "merchant"),
        auditAPI.stats("merchant"),
      ]);
      setMe(meRes.user || meRes.data || s.user);
      setLogs(logRes.data || []);
      setStats(statRes.data || null);
    } catch (err) {
      toast?.(err.message || "Failed to load security telemetry");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (s) loadAll(s);
    else setLoading(false);
  }, []);

  const handleGenerate2FA = async () => {
    try {
      const res = await authAPI.generate2FA("merchant");
      setQrData(res.data || res);
      toast?.("Scan QR code in Google Authenticator / Authy");
    } catch (err) {
      toast?.(err.message || "Failed to initialize 2FA");
    }
  };

  const handleEnable2FA = async (e) => {
    e.preventDefault();
    if (!qrData?.secret) return;
    try {
      await authAPI.enable2FA(qrData.secret, otpCode.trim(), "merchant");
      setQrData(null);
      setOtpCode("");
      toast?.("Two-Factor Authentication enabled!");
      if (session) loadAll(session);
    } catch (err) {
      toast?.(err.message || "Invalid 6-digit code");
    }
  };

  const handleDisable2FA = async (e) => {
    e.preventDefault();
    try {
      await authAPI.disable2FA(disableCode.trim(), "merchant");
      setDisableCode("");
      toast?.("Two-Factor Authentication disabled");
      if (session) loadAll(session);
    } catch (err) {
      toast?.(err.message || "Invalid code");
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await authAPI.changePassword(currentPassword, newPassword, "merchant");
      setCurrentPassword("");
      setNewPassword("");
      toast?.("Password updated successfully");
    } catch (err) {
      toast?.(err.message || "Password change failed");
    }
  };

  const handleLogoutAll = async () => {
    try {
      await authAPI.logoutAll("merchant");
      setMerchantSession(null);
      toast?.("All sessions revoked across all devices");
      router.replace("/merchant-login");
    } catch (err) {
      toast?.(err.message || "Could not revoke sessions");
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
          <h1>Security, 2FA &amp; Forensic Audit Logs</h1>
          <div className="sub">Isolated security events, Authenticator TOTP &amp; session control for <code>{session.tenantId}</code></div>
        </div>
        <button type="button" className="btn" onClick={handleLogoutAll}>
          <Icon name="lock" size={15} /> Revoke All Sessions
        </button>
      </div>

      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mb-6">
        {/* 2FA Card */}
        <div className="card">
          <div className="card-h">
            <h3>Two-Factor Authentication (TOTP)</h3>
            <span className={`badge ${me?.isTwoFactorEnabled ? "ok" : ""}`}>
              {me?.isTwoFactorEnabled ? "Enabled" : "Not Enabled"}
            </span>
          </div>
          <div className="card-b space-y-3">
            {me?.isTwoFactorEnabled ? (
              <form onSubmit={handleDisable2FA} className="space-y-3">
                <p className="text-sm2 text-ink-2">Your merchant account is protected with Authenticator 2FA.</p>
                <div className="flex gap-2">
                  <input
                    className="inp flex-1"
                    placeholder="6-digit code to disable"
                    value={disableCode}
                    onChange={(e) => setDisableCode(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn">Disable 2FA</button>
                </div>
              </form>
            ) : qrData ? (
              <form onSubmit={handleEnable2FA} className="space-y-3">
                <div className="flex items-center gap-4 flex-wrap">
                  {qrData.qrCodeUrl && (
                    <img src={qrData.qrCodeUrl} alt="2FA QR" style={{ width: 130, height: 130, borderRadius: 8, border: "1px solid #e2e8f0" }} />
                  )}
                  <div className="text-xs2 space-y-1 flex-1 min-w-0">
                    <b>1. Scan QR in Google Authenticator</b>
                    <div>Secret: <code>{qrData.secret}</code></div>
                    <b>2. Enter the 6-digit code below:</b>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input
                    className="inp flex-1"
                    placeholder="123456"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn primary">Verify &amp; Enable</button>
                </div>
              </form>
            ) : (
              <div className="space-y-3">
                <p className="text-sm2 text-ink-3">Protect owner sign-ins and billing changes with a Time-Based One-Time Password.</p>
                <button type="button" className="btn primary" onClick={handleGenerate2FA}>
                  <Icon name="shield" size={16} /> Setup 2FA Authenticator
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Password Change Card */}
        <form onSubmit={handleChangePassword} className="card">
          <div className="card-h"><h3>Change Owner Password</h3></div>
          <div className="card-b space-y-3">
            <div className="field">
              <label>Current Password</label>
              <input className="inp" type="password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            </div>
            <div className="field">
              <label>New Strong Password (8+ chars, upper, lower, number, symbol)</label>
              <input className="inp" type="password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            </div>
            <button type="submit" className="btn primary btn-block">Update Password</button>
          </div>
        </form>
      </div>

      {/* Audit Stats */}
      <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-4">
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Total Security Events</div><div className="text-[24px] font-bold">{stats?.total ?? logs.length}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Merchant Actions</div><div className="text-[24px] font-bold">{stats?.merchantCount ?? 0}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Customer Events</div><div className="text-[24px] font-bold">{stats?.customerCount ?? 0}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Warnings / Critical</div><div className="text-[24px] font-bold">{stats?.criticalCount ?? 0}</div></div></div>
      </div>

      {/* Audit Table */}
      <div className="card">
        <div className="card-h">
          <h3>Tenant Forensic Audit Trail</h3>
          <div className="flex gap-2">
            <input
              className="inp sm"
              placeholder="Search IP, email, order #…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="button" className="btn sm" onClick={() => loadAll(session)}>Search</button>
          </div>
        </div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Time</th>
                <th>Event</th>
                <th>Actor</th>
                <th>Details</th>
                <th>IP / Device</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={5}>Loading audit logs…</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={5} className="text-center py-6 text-ink-3">No audit entries recorded yet.</td></tr>
              ) : (
                logs.map((l) => (
                  <tr key={l._id}>
                    <td className="text-xs2">{new Date(l.timestamp || l.createdAt).toLocaleString()}</td>
                    <td><span className={`badge ${l.severity === "warning" || l.severity === "critical" ? "bad" : "ok"}`}>{l.event}</span></td>
                    <td className="text-xs2">{l.actor?.email || l.actor?.name || l.actorType}</td>
                    <td className="text-sm2">{l.message}</td>
                    <td className="text-xs2"><code>{l.device?.ip || "—"}</code></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

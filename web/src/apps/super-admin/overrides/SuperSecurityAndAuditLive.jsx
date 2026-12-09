"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { authAPI, getSuperSession, platformAPI, setSuperSession } from "@/lib/api";

export default function SuperSecurityAndAuditLive() {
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
  const [loading, setLoading] = useState(true);

  const load = async (s) => {
    try {
      const [meRes, auditRes] = await Promise.all([
        authAPI.getMe("super", "marketplace"),
        platformAPI.superAuditLogs(),
      ]);
      setMe(meRes.user || meRes.data || s.user);
      setLogs(auditRes.data || []);
      setStats(auditRes.stats || null);
    } catch (err) {
      toast?.(err.message || "Failed to load Control Plane security telemetry");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const s = getSuperSession();
    setSession(s);
    if (s) load(s);
    else setLoading(false);
  }, []);

  const handleGenerate2FA = async () => {
    try {
      const res = await authAPI.generate2FA("super");
      setQrData(res.data || res);
      toast?.("Scan QR in Authenticator app");
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleEnable2FA = async (e) => {
    e.preventDefault();
    try {
      await authAPI.enable2FA(qrData.secret, otpCode.trim(), "super");
      setQrData(null);
      setOtpCode("");
      toast?.("Super Admin 2FA enabled!");
      if (session) load(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleDisable2FA = async (e) => {
    e.preventDefault();
    try {
      await authAPI.disable2FA(disableCode.trim(), "super");
      setDisableCode("");
      toast?.("Super Admin 2FA disabled");
      if (session) load(session);
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    try {
      await authAPI.changePassword(currentPassword, newPassword, "super");
      setCurrentPassword("");
      setNewPassword("");
      toast?.("Super Admin password updated");
    } catch (err) {
      toast?.(err.message);
    }
  };

  const handleLogoutAll = async () => {
    try {
      await authAPI.logoutAll("super");
      setSuperSession(null);
      toast?.("All Super Admin sessions revoked");
      router.replace("/super-admin-login");
    } catch (err) {
      toast?.(err.message);
    }
  };

  if (!session) {
    return (
      <div className="card">
        <div className="card-b p-8 text-center">
          <Link href="/super-admin-login" className="btn primary">Super Admin Login</Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Control Plane Security, 2FA &amp; Cross-Tenant Audit Trail</h1>
          <div className="sub">Platform-wide forensic events, impersonations, and authenticator security</div>
        </div>
        <button type="button" className="btn" onClick={handleLogoutAll}>
          <Icon name="lock" size={15} /> Revoke All Sessions
        </button>
      </div>

      <div className="grid gap-4 grid-cols-2 mob:grid-cols-1 mb-6">
        <div className="card">
          <div className="card-h">
            <h3>Super Admin 2FA (TOTP)</h3>
            <span className={`badge ${me?.isTwoFactorEnabled ? "ok" : ""}`}>
              {me?.isTwoFactorEnabled ? "Enabled" : "Not Enabled"}
            </span>
          </div>
          <div className="card-b space-y-3">
            {me?.isTwoFactorEnabled ? (
              <form onSubmit={handleDisable2FA} className="flex gap-2">
                <input
                  className="inp flex-1"
                  placeholder="6-digit code to disable"
                  value={disableCode}
                  onChange={(e) => setDisableCode(e.target.value)}
                  required
                />
                <button type="submit" className="btn">Disable 2FA</button>
              </form>
            ) : qrData ? (
              <form onSubmit={handleEnable2FA} className="space-y-3">
                <div className="flex items-center gap-4">
                  {qrData.qrCodeUrl && <img src={qrData.qrCodeUrl} alt="Super Admin 2FA" style={{ width: 120, height: 120 }} />}
                  <div className="text-xs2">Secret: <code>{qrData.secret}</code></div>
                </div>
                <div className="flex gap-2">
                  <input className="inp flex-1" placeholder="123456" maxLength={6} value={otpCode} onChange={(e) => setOtpCode(e.target.value)} required />
                  <button type="submit" className="btn primary">Enable 2FA</button>
                </div>
              </form>
            ) : (
              <button type="button" className="btn primary" onClick={handleGenerate2FA}>
                <Icon name="shield" size={16} /> Setup Super Admin 2FA QR
              </button>
            )}
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="card">
          <div className="card-h"><h3>Change Super Admin Password</h3></div>
          <div className="card-b space-y-3">
            <input className="inp" type="password" placeholder="Current password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
            <input className="inp" type="password" placeholder="New strong password" required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <button type="submit" className="btn primary btn-block">Update Admin Password</button>
          </div>
        </form>
      </div>

      <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1 mb-4">
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Events Aggregated</div><div className="text-[24px] font-bold">{stats?.total ?? logs.length}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Warnings / Critical</div><div className="text-[24px] font-bold">{stats?.criticalOrWarning ?? 0}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Impersonations</div><div className="text-[24px] font-bold">{stats?.impersonations ?? 0}</div></div></div>
        <div className="card"><div className="card-b"><div className="text-xs2 text-ink-3">Tenants Covered</div><div className="text-[24px] font-bold">{stats?.tenantsCovered ?? 0}</div></div></div>
      </div>

      <div className="card">
        <div className="card-h"><h3>Cross-Platform Security Audit Feed</h3></div>
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Time</th>
                <th>Tenant</th>
                <th>Event</th>
                <th>Actor</th>
                <th>Details</th>
                <th>IP</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6}>Loading cross-tenant audit feed…</td></tr>
              ) : logs.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-6 text-ink-3">No audit events recorded yet.</td></tr>
              ) : (
                logs.map((l, idx) => (
                  <tr key={l._id || idx}>
                    <td className="text-xs2">{new Date(l.timestamp || l.createdAt).toLocaleString()}</td>
                    <td><b>{l.tenantName || l.tenantId}</b></td>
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

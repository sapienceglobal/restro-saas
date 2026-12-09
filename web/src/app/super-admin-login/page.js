"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { authAPI, setSuperSession } from "@/lib/api";
import { validateEmail, validateOtp6 } from "@/lib/validation";

function SuperAdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [requires2fa, setRequires2fa] = useState(false);
  const [tempToken, setTempToken] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const completeSuperLogin = (authRes) => {
    if (authRes.user?.role !== "admin") {
      throw new Error("This account does not have Platform Super Admin privileges.");
    }
    setSuperSession({
      token: authRes.token,
      user: authRes.user,
      tenantId: "marketplace",
    });
    router.push("/super-admin/global-dashboard");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const emailErr = validateEmail(email);
    if (emailErr) {
      setError(emailErr);
      return;
    }
    if (!password) {
      setError("Password is required.");
      return;
    }
    setLoading(true);
    try {
      const authRes = await authAPI.login(email.trim(), password, "marketplace");
      if (authRes.requires2fa && authRes.tempToken) {
        setRequires2fa(true);
        setTempToken(authRes.tempToken);
        return;
      }
      completeSuperLogin(authRes);
    } catch (err) {
      setError(err.message || "Invalid Super Admin credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify2fa = async (e) => {
    e.preventDefault();
    if (!tempToken) return;
    setError("");
    const otpErr = validateOtp6(twoFactorCode);
    if (otpErr) {
      setError(otpErr);
      return;
    }
    setLoading(true);
    try {
      const authRes = await authAPI.verify2FA(tempToken, twoFactorCode.trim(), "marketplace");
      completeSuperLogin(authRes);
    } catch (err) {
      setError(err.message || "Invalid 2FA authenticator code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center p-6" style={{ background: "var(--bg)" }}>
      <div className="card max-w-[440px] w-full">
        <div className="card-b p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="sq lg" style={{ background: "#111827", color: "#fff" }}><Icon name="shield" size={20} /></span>
            <div>
              <h1 className="text-[22px] font-bold">Platform Super Admin</h1>
              <p className="text-xs2 text-ink-3">Sapience Control Plane · Role-Verified Access</p>
            </div>
          </div>

          {error && (
            <div className="card mb-4" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
              <div className="card-b py-2 px-3 text-sm2 text-[#991b1b]">{error}</div>
            </div>
          )}

          {requires2fa ? (
            <form onSubmit={handleVerify2fa} className="form">
              <div className="card mb-2" style={{ background: "#f8fafc" }}>
                <div className="card-b py-2 px-3 text-xs2 text-ink-2">
                  Enter the 6-digit TOTP code from your Super Admin Authenticator app.
                </div>
              </div>
              <div className="field">
                <label>6-Digit Authenticator Code</label>
                <input
                  className="inp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  placeholder="123456"
                  value={twoFactorCode}
                  onChange={(e) => setTwoFactorCode(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading} className="btn primary lg w-full justify-center">
                <Icon name="shield" size={16} />
                {loading ? "Verifying 2FA…" : "Verify & Enter Control Plane"}
              </button>
              <button
                type="button"
                className="btn sm w-full justify-center"
                onClick={() => {
                  setRequires2fa(false);
                  setTempToken("");
                  setTwoFactorCode("");
                }}
              >
                Back to login
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="form">
              <div className="field">
                <label>Super Admin Email</label>
                <input
                  className="inp"
                  type="email"
                  required
                  placeholder="admin@sapienceresto.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Password</label>
                <input
                  className="inp"
                  type="password"
                  required
                  placeholder="Enter admin password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading} className="btn primary lg w-full justify-center">
                <Icon name="shield" size={16} />
                {loading ? "Authenticating…" : "Enter Control Plane"}
              </button>
            </form>
          )}

          <div className="dvd my-5" />
          <div className="flex items-center justify-between text-sm2">
            <Link href="/merchant-login" className="underline">Merchant Login</Link>
            <Link href="/" className="text-ink-3">Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SuperAdminLoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading…</div>}>
      <SuperAdminLoginForm />
    </Suspense>
  );
}

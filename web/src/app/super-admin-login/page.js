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
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="vp-page">
      <div className="auth-split">
        {/* Left Control Plane Showcase */}
        <aside className="auth-showcase super">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <span className="logo" style={{ background: "#B8860B" }}>S</span>
              <div>
                <div className="font-b text-md2">Sapience Control Plane</div>
                <div className="text-xs2" style={{ opacity: 0.72 }}>Platform Governance Portal</div>
              </div>
            </Link>
            <Link href="/" className="btn sm" style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "none" }}>
              Platform Hub
            </Link>
          </div>

          <div className="auth-desk-only my-auto space-y-6">
            <div>
              <span className="badge" style={{ background: "rgba(233,162,27,.2)", color: "#F8D17B" }}>
                Role-Verified Admin Access
              </span>
              <h2 className="display mt-4" style={{ fontSize: "38px", lineHeight: 1.1 }}>
                Full telemetry &amp; fleet control across every tenant.
              </h2>
              <p className="mt-3 text-sm2" style={{ opacity: 0.82, maxWidth: "440px", lineHeight: 1.65 }}>
                Provision new restaurants, manage SaaS plans and Stripe invoices, toggle feature entitlements, audit security events, and support tenants safely.
              </p>
            </div>

            <div className="auth-glass space-y-2.5 text-sm2">
              {[
                ["db", "Isolated Tenant Fleet", "Per-restaurant MongoDB provisioning & cache telemetry"],
                ["sliders", "Feature Entitlements Matrix", "Toggle POS, KDS, Reservations, Custom Domains & Mobile"],
                ["shield", "Security & Audit Trails", "Cross-tenant IP/actor logging, 2FA & session revocation"],
              ].map(([ic, title, desc]) => (
                <div key={title} className="flex items-start gap-3 py-1">
                  <span className="sq" style={{ background: "rgba(255,255,255,.1)", color: "#F8D17B" }}>
                    <Icon name={ic} size={17} />
                  </span>
                  <div>
                    <div className="font-b">{title}</div>
                    <div className="text-xs2" style={{ opacity: 0.76 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="auth-desk-only flex items-center justify-between text-xs2" style={{ opacity: 0.72 }}>
            <span>Sapience Global Cloud</span>
            <Link href="/merchant-login" className="text-white underline">Merchant Portal →</Link>
          </div>
        </aside>

        {/* Right Super Admin Sign-In */}
        <main className="auth-pane-wrap">
          <div className="auth-pane">
            <div className="auth-card">
              <div className="mb-6">
                <span className="badge solid"><Icon name="shield" size={12} /> Control Plane</span>
                <h1 className="display text-[28px] mt-3">
                  {requires2fa ? "Verify Admin TOTP" : "Super Admin Sign In"}
                </h1>
                <p className="text-sm2 text-ink-3 mt-1">
                  {requires2fa
                    ? "Enter the 6-digit TOTP code from your Super Admin authenticator app."
                    : "Restricted to authorized platform administrators."}
                </p>
              </div>

              {error && (
                <div className="alert bad mb-4" role="alert">
                  <Icon name="alert" size={18} />
                  <span>{error}</span>
                </div>
              )}

              {requires2fa ? (
                <form onSubmit={handleVerify2fa} className="form" noValidate>
                  <div className="field req">
                    <label htmlFor="super-2fa">6-Digit Authenticator Code</label>
                    <input
                      id="super-2fa"
                      name="one-time-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      enterKeyHint="done"
                      maxLength={6}
                      required
                      className="inp text-center text-[20px] font-bold tracking-widest"
                      placeholder="123456"
                      value={twoFactorCode}
                      onChange={(e) => setTwoFactorCode(e.target.value)}
                    />
                  </div>
                  <button type="submit" disabled={loading} className="btn primary lg btn-block">
                    <Icon name="shield" size={16} />
                    <span>{loading ? "Verifying 2FA…" : "Verify & Enter Control Plane"}</span>
                  </button>
                  <button
                    type="button"
                    className="btn sm btn-block"
                    onClick={() => {
                      setRequires2fa(false);
                      setTempToken("");
                      setTwoFactorCode("");
                      setError("");
                    }}
                  >
                    Back to login
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="form" noValidate>
                  <div className="field req">
                    <label htmlFor="super-email">Super Admin Email</label>
                    <div className="inp-ic">
                      <Icon name="mail" size={17} />
                      <input
                        id="super-email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        enterKeyHint="next"
                        required
                        className="inp"
                        placeholder="admin@sapienceglobal.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field req">
                    <label htmlFor="super-password">Password</label>
                    <div className="pw-wrap">
                      <div className="inp-ic">
                        <Icon name="lock" size={17} />
                        <input
                          id="super-password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          enterKeyHint="done"
                          required
                          className="inp"
                          placeholder="Enter admin password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                      <button
                        type="button"
                        className="pw-btn"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <button type="submit" disabled={loading} className="btn primary lg btn-block">
                    <Icon name="shield" size={16} />
                    <span>{loading ? "Authenticating…" : "Enter Control Plane"}</span>
                  </button>
                </form>
              )}

              <div className="dvd my-5" />
              <div className="flex items-center justify-between text-sm2">
                <Link href="/merchant-login" className="underline">Merchant Login</Link>
                <Link href="/" className="text-ink-3">Platform Hub</Link>
              </div>
            </div>
          </div>
        </main>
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

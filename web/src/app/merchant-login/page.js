"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { authAPI, platformAPI, setMerchantSession } from "@/lib/api";
import { validateEmail, validateOtp6 } from "@/lib/validation";

function MerchantLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [requires2fa, setRequires2fa] = useState(false);
  const [tempToken, setTempToken] = useState("");
  const [pendingTenant, setPendingTenant] = useState(null);
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const completeLogin = (authRes, tenantId, tenantName) => {
    setMerchantSession({
      token: authRes.token,
      user: authRes.user,
      tenantId,
      restaurantId: authRes.user?.restaurantId?._id || authRes.user?.restaurantId || null,
      name: tenantName || authRes.user?.restaurantId?.name || tenantId,
    });
    router.push("/merchant-admin/dashboard");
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
      const lookup = await platformAPI.lookupMerchant(email.trim());
      const { tenantId, name } = lookup.data;
      if (!tenantId || tenantId === "marketplace") {
        throw new Error("Please use Super Admin Login for platform admin accounts.");
      }

      const authRes = await authAPI.login(email.trim(), password, tenantId);
      if (authRes.requires2fa && authRes.tempToken) {
        setRequires2fa(true);
        setTempToken(authRes.tempToken);
        setPendingTenant({ tenantId, name });
        return;
      }
      completeLogin(authRes, tenantId, name);
    } catch (err) {
      setError(err.message || "Invalid merchant credentials");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify2fa = async (e) => {
    e.preventDefault();
    if (!pendingTenant || !tempToken) return;
    setError("");
    const otpErr = validateOtp6(twoFactorCode);
    if (otpErr) {
      setError(otpErr);
      return;
    }
    setLoading(true);
    try {
      const authRes = await authAPI.verify2FA(tempToken, twoFactorCode.trim(), pendingTenant.tenantId);
      completeLogin(authRes, pendingTenant.tenantId, pendingTenant.name);
    } catch (err) {
      setError(err.message || "Invalid 2FA authenticator code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="vp-page">
      <div className="auth-split">
        {/* Left Editorial Brand Showcase */}
        <aside className="auth-showcase merchant">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 text-white">
              <span className="logo" style={{ background: "rgba(255,255,255,.16)" }}>S</span>
              <div>
                <div className="font-b text-md2">Sapience RestaurantCloud</div>
                <div className="text-xs2" style={{ opacity: 0.78 }}>Merchant Operations Suite</div>
              </div>
            </Link>
            <Link href="/" className="btn sm" style={{ background: "rgba(255,255,255,.14)", color: "#fff", border: "none" }}>
              Platform Hub
            </Link>
          </div>

          <div className="auth-desk-only my-auto space-y-6">
            <div>
              <span className="badge" style={{ background: "rgba(255,255,255,.16)", color: "#fff" }}>
                Isolated Tenant Workspace
              </span>
              <h2 className="display mt-4" style={{ fontSize: "38px", lineHeight: 1.1 }}>
                Run your storefront, POS &amp; kitchen from one place.
              </h2>
              <p className="mt-3 text-sm2" style={{ opacity: 0.86, maxWidth: "440px", lineHeight: 1.65 }}>
                Automatic tenant detection routes your email directly into your restaurant&apos;s isolated database, live order inbox, menu editor, and 30-theme customizer.
              </p>
            </div>

            <div className="auth-glass space-y-3">
              <div className="flex items-center gap-3">
                <div className="ph has-img" style={{ width: "54px", height: "54px", borderRadius: "12px" }}>
                  <img src="/img/themes/indian/d1.jpg" alt="Restaurant dishes showcase" />
                </div>
                <div className="min-w-0">
                  <div className="font-b text-sm2">Instant Storefront Sync</div>
                  <div className="text-xs2" style={{ opacity: 0.8 }}>
                    Menu, pricing, hours &amp; theme changes publish live in milliseconds.
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 pt-2 text-xs2" style={{ borderTop: "1px solid rgba(255,255,255,.14)" }}>
                <div><b className="block text-[15px]">POS</b><span style={{ opacity: 0.78 }}>Counter &amp; Tables</span></div>
                <div><b className="block text-[15px]">KDS</b><span style={{ opacity: 0.78 }}>Live Socket.io</span></div>
                <div><b className="block text-[15px]">2FA</b><span style={{ opacity: 0.78 }}>TOTP Protected</span></div>
              </div>
            </div>
          </div>

          <div className="auth-desk-only flex items-center justify-between text-xs2" style={{ opacity: 0.78 }}>
            <span>New client restaurant?</span>
            <Link href="/launch" className="text-white underline font-semibold">Launch Store in 60s →</Link>
          </div>
        </aside>

        {/* Right Sign-In Form */}
        <main className="auth-pane-wrap">
          <div className="auth-pane">
            <div className="auth-card">
              <div className="mb-6">
                <span className="eyebrow"><Icon name="store" size={14} /> Merchant Admin</span>
                <h1 className="display text-[28px] mt-3">
                  {requires2fa ? "Two-Factor Verification" : "Sign in to your restaurant"}
                </h1>
                <p className="text-sm2 text-ink-3 mt-1">
                  {requires2fa
                    ? `Enter the 6-digit authenticator code for ${pendingTenant?.name || "your store"}.`
                    : "Enter your merchant email and password to access your dashboard."}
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
                    <label htmlFor="merchant-2fa">6-Digit Authenticator Code</label>
                    <input
                      id="merchant-2fa"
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
                    <Icon name="lock" size={16} />
                    <span>{loading ? "Verifying 2FA…" : "Verify & Sign in"}</span>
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
                    Back to password login
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="form" noValidate>
                  <div className="field req">
                    <label htmlFor="merchant-email">Merchant Email</label>
                    <div className="inp-ic">
                      <Icon name="mail" size={17} />
                      <input
                        id="merchant-email"
                        name="email"
                        type="email"
                        autoComplete="username"
                        spellCheck={false}
                        enterKeyHint="next"
                        required
                        className="inp"
                        placeholder="owner@yourrestaurant.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field req">
                    <label htmlFor="merchant-password">Password</label>
                    <div className="pw-wrap">
                      <div className="inp-ic">
                        <Icon name="lock" size={17} />
                        <input
                          id="merchant-password"
                          name="password"
                          type={showPassword ? "text" : "password"}
                          autoComplete="current-password"
                          enterKeyHint="done"
                          required
                          className="inp"
                          placeholder="Enter your password"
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
                    <Icon name="lock" size={16} />
                    <span>{loading ? "Signing in…" : "Sign in to Merchant Admin"}</span>
                  </button>
                </form>
              )}

              <div className="dvd my-5" />
              <div className="flex items-center justify-between text-sm2 flex-wrap gap-2">
                <Link href="/launch" className="font-b underline">Launch New Restaurant</Link>
                <div className="flex items-center gap-3 text-ink-3">
                  <Link href="/pos/pos-login" className="text-ink-2">POS Login</Link>
                  <Link href="/" className="text-ink-3">Home</Link>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function MerchantLoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading…</div>}>
      <MerchantLoginForm />
    </Suspense>
  );
}

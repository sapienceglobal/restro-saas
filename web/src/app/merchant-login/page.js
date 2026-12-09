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
    <div className="min-h-screen grid place-items-center p-6" style={{ background: "var(--bg)" }}>
      <div className="card max-w-[440px] w-full">
        <div className="card-b p-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="sq lg" style={{ background: "var(--pri)", color: "#fff" }}><b>S</b></span>
            <div>
              <h1 className="text-[22px] font-bold">Merchant Admin Portal</h1>
              <p className="text-xs2 text-ink-3">Secure isolated tenant authentication · 2FA supported</p>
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
                  Two-factor authentication is enabled for <b>{pendingTenant?.name}</b>. Enter the 6-digit code from your Authenticator app.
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
                <Icon name="lock" size={16} />
                {loading ? "Verifying 2FA…" : "Verify & Sign in"}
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
                Back to password login
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="form">
              <div className="field">
                <label>Merchant Email</label>
                <input
                  className="inp"
                  type="email"
                  required
                  placeholder="owner@yourrestaurant.com"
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
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <button type="submit" disabled={loading} className="btn primary lg w-full justify-center">
                <Icon name="lock" size={16} />
                {loading ? "Signing in…" : "Sign in to Merchant Admin"}
              </button>
            </form>
          )}

          <div className="dvd my-5" />
          <div className="flex items-center justify-between text-sm2">
            <Link href="/launch" className="underline">Launch New Restaurant</Link>
            <Link href="/" className="text-ink-3">Home</Link>
          </div>
        </div>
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

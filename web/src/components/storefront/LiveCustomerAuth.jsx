"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { customerAuthAPI } from "@/lib/api";
import { useToast } from "@/components/ui/interactive";
import {
  validateEmail,
  validateOtp6,
  validatePersonName,
  validatePhone,
  validateStrongPassword,
} from "@/lib/validation";
import { P, Td } from "./kit";
import Go from "./Go";
import { useOptionalStorefrontCart } from "./StorefrontCartContext";

export default function LiveCustomerAuth({ t, page }) {
  const cart = useOptionalStorefrontCart();
  const toast = useToast();
  const router = useRouter();

  const initialMode = page === "sign-up" ? "signup" : page === "otp-verification" ? "otp" : "signin";
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [devOtpHint, setDevOtpHint] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!cart) return null;

  const tenantId = cart.tenantId;

  const handleSignIn = async (e) => {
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
      const res = await customerAuthAPI.login(email.trim(), password, tenantId);
      cart.loginCustomer({ token: res.token, user: res.user });
      toast?.(`Welcome back, ${res.user?.name || "friend"}!`);
      router.push(`/site/${tenantId}/homepage`);
    } catch (err) {
      setError(err.message || "Sign in failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    const fieldErr =
      validatePersonName(name, "Full Name") ||
      validateEmail(email) ||
      validatePhone(phone, { required: false, label: "Phone Number" }) ||
      validateStrongPassword(password) ||
      (confirmPassword !== password ? "Passwords do not match." : null);
    if (fieldErr) {
      setError(fieldErr);
      return;
    }
    setLoading(true);
    try {
      const res = await customerAuthAPI.register(
        {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          password,
        },
        tenantId
      );
      if (res.devOtp) {
        setDevOtpHint(res.devOtp);
      }
      setOtp("");
      setMode("otp");
      toast?.("Verification code sent to your email");
    } catch (err) {
      setError(err.message || "Could not create account");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    const otpErr = validateOtp6(otp);
    if (otpErr) {
      setError(otpErr);
      return;
    }
    setLoading(true);
    try {
      const res = await customerAuthAPI.verifyOtp(email.trim(), otp.trim(), tenantId);
      if (res.token && res.user) {
        cart.loginCustomer({ token: res.token, user: res.user });
      } else {
        const loginRes = await customerAuthAPI.login(email.trim(), password, tenantId);
        cart.loginCustomer({ token: loginRes.token, user: loginRes.user });
      }
      toast?.("Email verified — signed in!");
      router.push(`/site/${tenantId}/homepage`);
    } catch (err) {
      setError(err.message || "Invalid verification code");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative grid place-items-center" style={{ minHeight: 640, padding: "40px 16px" }}>
      <div className="absolute inset-0">
        <P t={t} k="hero" style={{ height: "100%" }} />
        <div className="absolute inset-0" style={{ background: "color-mix(in srgb,var(--t-dark) 72%,transparent)" }} />
      </div>

      <div className="card relative" style={{ width: "min(460px,100%)", boxShadow: "0 30px 80px rgba(0,0,0,.35)" }}>
        <div className="card-b" style={{ padding: 32 }}>
          <div className="text-center">
            <span className="mono-logo" style={{ margin: "auto", width: 56, height: 56, fontSize: 26 }}>{t.name[0]}</span>
            <Td size={28} className="mt-4">
              {mode === "signup" ? `Join ${t.name}` : mode === "otp" ? "Verify Email" : `Sign in to ${t.name}`}
            </Td>
            <p className="mut text-sm2 mt-1">
              {mode === "otp"
                ? `Enter the 6-digit code sent to ${email}`
                : "Earn loyalty points, save addresses, and track live orders."}
            </p>
          </div>

          {error && (
            <div className="card mt-4" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
              <div className="card-b py-2 px-3 text-sm2 text-[#991b1b]">{error}</div>
            </div>
          )}

          {mode === "signin" && (
            <form onSubmit={handleSignIn} className="form mt-5">
              <div className="field">
                <label>Email</label>
                <input className="inp" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="field">
                <label>Password</label>
                <input className="inp" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
              </div>
              <button type="submit" disabled={loading} className="btn primary lg w-full justify-center">
                {loading ? "Signing in…" : "Sign In"}
              </button>
              <div className="text-sm2 text-center mut mt-2">
                New here?{" "}
                <button type="button" className="underline font-b" onClick={() => { setError(""); setMode("signup"); }}>
                  Create an account
                </button>
                {" · "}
                <Go to="cart" className="underline">Guest checkout</Go>
              </div>
            </form>
          )}

          {mode === "signup" && (
            <form onSubmit={handleSignUp} className="form mt-5">
              <div className="field">
                <label>Full Name *</label>
                <input className="inp" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
              </div>
              <div className="field">
                <label>Email *</label>
                <input className="inp" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div className="field">
                <label>Phone Number</label>
                <input className="inp" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+1 555 234 5678" />
              </div>
              <div className="field">
                <label>Password * (8+ chars, upper, lower, number, @$!%*?&amp;)</label>
                <input className="inp" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 8 chars (Aa1@)" />
              </div>
              <div className="field">
                <label>Confirm Password *</label>
                <input className="inp" type="password" required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter password" />
              </div>
              <button type="submit" disabled={loading} className="btn primary lg w-full justify-center">
                {loading ? "Creating Account…" : "Create Account & Send OTP"}
              </button>
              <div className="text-sm2 text-center mut mt-2">
                Already have an account?{" "}
                <button type="button" className="underline font-b" onClick={() => { setError(""); setMode("signin"); }}>
                  Sign in
                </button>
              </div>
            </form>
          )}

          {mode === "otp" && (
            <form onSubmit={handleVerifyOtp} className="form mt-5">
              {devOtpHint && (
                <div className="card" style={{ background: "#f0fdf4", borderColor: "#16a34a" }}>
                  <div className="card-b py-2 px-3 text-xs2 flex items-center justify-between gap-2" style={{ color: "#166534" }}>
                    <span>Local sandbox OTP (no SMTP): <b>{devOtpHint}</b></span>
                    <button type="button" className="btn sm" onClick={() => setOtp(devOtpHint)}>Fill</button>
                  </div>
                </div>
              )}
              <div className="field">
                <label>6-Digit Verification Code</label>
                <input
                  className="inp text-center text-[22px] font-bold tracking-widest"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="6-digit code"
                />
              </div>
              <button type="submit" disabled={loading} className="btn primary lg w-full justify-center">
                {loading ? "Verifying…" : "Verify & Continue"}
              </button>
              <div className="text-sm2 text-center mut mt-2">
                <button type="button" className="underline" onClick={() => customerAuthAPI.resendOtp(email, tenantId).then((r) => { if (r?.devOtp) setDevOtpHint(r.devOtp); toast?.("OTP resent"); })}>
                  Resend code
                </button>
                {" · "}
                <button type="button" className="underline" onClick={() => setMode("signin")}>
                  Back to Sign In
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

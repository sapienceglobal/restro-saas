"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import {
  authAPI,
  getMerchantSession,
  platformAPI,
  posAPI,
  setMerchantSession,
  setPosStaffSession,
} from "@/lib/api";
import { validateEmail, validateMoney, validatePin4 } from "@/lib/validation";

const FLOAT_STORAGE_KEY = "sapience_pos_register_float";

export default function PosLoginLive() {
  const router = useRouter();
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [pin, setPin] = useState("");
  const [openingFloat, setOpeningFloat] = useState("250.00");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [clock, setClock] = useState("");
  const [todayLabel, setTodayLabel] = useState("");

  useEffect(() => {
    setSession(getMerchantSession());
    const savedFloat = typeof window !== "undefined" ? window.localStorage.getItem(FLOAT_STORAGE_KEY) : null;
    if (savedFloat) setOpeningFloat(savedFloat);

    const tick = () => {
      const d = new Date();
      setClock(d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setTodayLabel(d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" }));
    };
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleMerchantLogin = async (e) => {
    e.preventDefault();
    const emailErr = validateEmail(email);
    if (emailErr) {
      toast?.(emailErr);
      return;
    }
    if (!password) {
      toast?.("Password is required.");
      return;
    }
    setBusy(true);
    try {
      const lookup = await platformAPI.lookupMerchant(email.trim());
      const tenantId = lookup.data?.tenantId;
      if (!tenantId || tenantId === "marketplace") {
        throw new Error("Use a restaurant merchant account to pair a POS terminal.");
      }
      const res = await authAPI.login(email.trim(), password, tenantId);
      const nextSession = {
        token: res.token,
        tenantId,
        restaurantId: res.user?.restaurantId?._id || res.user?.restaurantId,
        name: res.user?.restaurantId?.name || lookup.data?.name || res.user?.name,
        user: res.user,
      };
      setMerchantSession(nextSession);
      setSession(nextSession);
      toast?.(`Terminal paired with ${nextSession.name}`);
    } catch (err) {
      toast?.(err.message || "POS merchant sign in failed");
    } finally {
      setBusy(false);
    }
  };

  const handlePinKey = (digit) => {
    if (digit === "clear") {
      setPin("");
      return;
    }
    if (digit === "back") {
      setPin((prev) => prev.slice(0, -1));
      return;
    }
    if (pin.length < 4) {
      setPin((prev) => prev + digit);
    }
  };

  const handleUnlockWithPin = async () => {
    if (!session) return;
    const pinErr = validatePin4(pin, { required: true, label: "Staff PIN" });
    if (pinErr) {
      toast?.(pinErr);
      return;
    }
    const floatErr = validateMoney(openingFloat, "Opening Cash Float", { min: 0, max: 50000 });
    if (floatErr) {
      toast?.(floatErr);
      return;
    }
    setBusy(true);
    try {
      const res = await posAPI.verifyPin(pin, session.restaurantId, session.tenantId);
      const emp = res.data;
      setPosStaffSession({
        id: emp._id,
        name: `${emp.firstName} ${emp.lastName || ""}`.trim(),
        role: emp.role || "cashier",
        mode: "pin",
      });
      if (typeof window !== "undefined") {
        window.localStorage.setItem(FLOAT_STORAGE_KEY, openingFloat || "250.00");
      }
      toast?.(`Unlocked register for ${emp.firstName}`);
      router.push("/pos/pos-order-builder");
    } catch (err) {
      toast?.(err.message || "Invalid 4-digit PIN");
      setPin("");
    } finally {
      setBusy(false);
    }
  };

  const handleOwnerUnlock = () => {
    if (!session) return;
    const floatErr = validateMoney(openingFloat, "Opening Cash Float", { min: 0, max: 50000 });
    if (floatErr) {
      toast?.(floatErr);
      return;
    }
    setPosStaffSession({
      id: session.user?._id || "owner",
      name: session.user?.name || "Owner / Manager",
      role: session.user?.role || "merchant",
      mode: "owner",
    });
    if (typeof window !== "undefined") {
      window.localStorage.setItem(FLOAT_STORAGE_KEY, openingFloat || "250.00");
    }
    toast?.("Register opened");
    router.push("/pos/pos-order-builder");
  };

  return (
    <div style={{ height: "100%", minHeight: "620px" }}>
      <div style={{ height: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", background: "var(--bg)" }}>
        <div
          style={{
            background: "linear-gradient(160deg,#0B3F3D,#0E8F8A 70%,#16B3C6)",
            color: "#fff",
            padding: "48px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
          className="hide-m"
        >
          <div className="flex items-center gap-3">
            <span className="logo lg" style={{ background: "rgba(255,255,255,.15)" }}>S</span>
            <div>
              <div className="b font-b lg text-[18px]">{session?.name || "Sapience Cloud POS"}</div>
              <div className="sm text-sm2" style={{ opacity: ".8" }}>
                {session ? `Tenant: ${session.tenantId} · Register 1` : "Terminal unpaired · Sign in"}
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: "64px", fontWeight: "300", letterSpacing: "-.03em" }}>
              {clock || "12:00"}
            </div>
            <div style={{ opacity: ".85" }}>
              {todayLabel || "POS Terminal Ready"}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 sm text-sm2" style={{ opacity: ".9" }}>
            <span className="flex items-center gap-2">
              <Icon name="wifi" size={16} /> Live Cloud Sync · KDS &amp; Tables Connected
            </span>
            <Link href="/merchant-admin/dashboard" className="btn sm" style={{ background: "rgba(255,255,255,.18)", color: "#fff", border: "none" }}>
              Admin
            </Link>
          </div>
        </div>

        <div style={{ display: "grid", placeItems: "center", padding: "24px" }}>
          <div style={{ width: "360px", maxWidth: "100%" }}>
            {!session ? (
              <form onSubmit={handleMerchantLogin} className="space-y-4">
                <div>
                  <h2 className="text-[22px] font-bold">Connect POS Terminal</h2>
                  <p className="text-sm2 text-ink-3 mt-1">
                    Sign in once with your restaurant merchant credentials to bind this register.
                  </p>
                </div>
                <div className="field">
                  <label>Merchant Email</label>
                  <input
                    className="inp"
                    type="email"
                    required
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
                    placeholder="Enter merchant password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <button type="submit" disabled={busy} className="btn primary xl btn-block">
                  {busy ? "Connecting..." : "Pair POS Terminal"}
                </button>
              </form>
            ) : (
              <div>
                <div className="text-center">
                  <div className="b font-b lg text-[18px]">Unlock Register</div>
                  <div className="xs text-xs2 text-ink-3 mt-1">
                    Enter 4-digit Employee PIN (default <code>1234</code> for new stores) or open directly as <b>{session.user?.name || "Owner"}</b>
                  </div>

                  <div className="pin-dots mt-5">
                    {[0, 1, 2, 3].map((idx) => (
                      <i key={idx} className={pin.length > idx ? "on" : ""} />
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <div className="keypad">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                      <button key={d} type="button" onClick={() => handlePinKey(d)}>
                        {d}
                      </button>
                    ))}
                    <button type="button" onClick={() => handlePinKey("clear")} style={{ fontSize: "13px" }}>
                      CLR
                    </button>
                    <button type="button" onClick={() => handlePinKey("0")}>
                      0
                    </button>
                    <button type="button" onClick={() => handlePinKey("back")}>
                      ⌫
                    </button>
                  </div>
                </div>

                <div className="field mt-4">
                  <label>Opening Cash Float ($)</label>
                  <input
                    className="inp"
                    type="number"
                    step="0.01"
                    value={openingFloat}
                    onChange={(e) => setOpeningFloat(e.target.value)}
                  />
                </div>

                <div className="grid gap-2 mt-4">
                  <button
                    type="button"
                    disabled={busy || pin.length !== 4}
                    onClick={handleUnlockWithPin}
                    className="btn primary lg btn-block"
                  >
                    {busy ? "Verifying PIN..." : "Unlock with Staff PIN"}
                  </button>
                  <button
                    type="button"
                    onClick={handleOwnerUnlock}
                    className="btn lg btn-block"
                  >
                    Unlock Directly as Owner / Manager
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMerchantSession(null);
                      setPosStaffSession(null);
                      setSession(null);
                    }}
                    className="btn sm btn-block"
                  >
                    Switch Restaurant Terminal
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

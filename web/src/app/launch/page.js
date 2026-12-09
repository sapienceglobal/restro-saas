"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { THEMES, timg } from "@/lib/themes";
import { platformAPI, setMerchantSession } from "@/lib/api";
import {
  validateEmail,
  validateHexColor,
  validatePersonName,
  validatePhone,
  validateRequiredText,
  validateStrongPassword,
  validateSubdomain,
} from "@/lib/validation";

const PLANS = [
  { id: "starter", name: "Starter", price: "$39/mo", desc: "Online ordering website + 30 themes + subdomain" },
  { id: "growth", name: "Growth", price: "$79/mo", badge: "Most Popular", desc: "Custom domain + POS + KDS + Loyalty + Catering & Reservations" },
  { id: "enterprise", name: "Enterprise", price: "$199/mo", desc: "Multi-location + White-label Customer Mobile App + Priority SLA" },
];

function slugifySub(val) {
  return String(val || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function LaunchWizardInner() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [subdomain, setSubdomain] = useState("");
  const [subManual, setSubManual] = useState(false);
  const [subStatus, setSubStatus] = useState({ checking: false, available: null, reason: "" });
  const [cuisine, setCuisine] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [ownerEmail, setOwnerEmail] = useState("");
  const [ownerPassword, setOwnerPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [themeId, setThemeId] = useState(THEMES[0].id);
  const selectedTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];
  const [primaryColor, setPrimaryColor] = useState(selectedTheme.c.pri);
  const [accentColor, setAccentColor] = useState(selectedTheme.c.acc);
  const [tagline, setTagline] = useState("");
  const [headline, setHeadline] = useState("");

  const [plan, setPlan] = useState("growth");
  const [seedStarterMenu, setSeedStarterMenu] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [checkingStep1, setCheckingStep1] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [launched, setLaunched] = useState(null);

  useEffect(() => {
    const qTheme = searchParams?.get("theme");
    if (qTheme) {
      const matched = THEMES.find((t) => t.id === qTheme);
      if (matched) {
        setThemeId(matched.id);
        setPrimaryColor(matched.c.pri);
        setAccentColor(matched.c.acc);
      }
    }
    const qPlan = searchParams?.get("plan");
    if (qPlan && ["starter", "growth", "enterprise"].includes(qPlan)) {
      setPlan(qPlan);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!subManual) {
      setSubdomain(slugifySub(name));
    }
  }, [name, subManual]);

  useEffect(() => {
    if (!subdomain || subdomain.length < 3) {
      setSubStatus({ checking: false, available: null, reason: "" });
      return;
    }
    const timer = setTimeout(async () => {
      setSubStatus((s) => ({ ...s, checking: true }));
      try {
        const res = await platformAPI.checkSubdomain(subdomain);
        setSubStatus({
          checking: false,
          available: res.data?.available,
          reason: res.data?.reason || "",
        });
      } catch {
        setSubStatus({ checking: false, available: null, reason: "" });
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [subdomain]);

  const selectTheme = (t) => {
    setThemeId(t.id);
    setPrimaryColor(t.c.pri);
    setAccentColor(t.c.acc);
    setFieldErrors((prev) => ({ ...prev, primaryColor: null, accentColor: null }));
  };

  const validateStep1 = async () => {
    const errs = {};
    const nameErr = validateRequiredText(name, "Restaurant Name", 2, 80);
    if (nameErr) errs.name = nameErr;

    const cleanSub = slugifySub(subdomain);
    const subErr = validateSubdomain(cleanSub);
    if (subErr) errs.subdomain = subErr;

    const cuisineErr = validateRequiredText(cuisine, "Cuisine Type", 2, 50);
    if (cuisineErr) errs.cuisine = cuisineErr;

    const phoneErr = validatePhone(phone, { required: true, label: "Phone Number" });
    if (phoneErr) errs.phone = phoneErr;

    const addrErr = validateRequiredText(address, "Restaurant Address", 6, 200);
    if (addrErr) errs.address = addrErr;

    const ownerNameErr = validatePersonName(ownerName, "Owner Full Name");
    if (ownerNameErr) errs.ownerName = ownerNameErr;

    const emailErr = validateEmail(ownerEmail);
    if (emailErr) errs.ownerEmail = emailErr;

    const pwdErr = validateStrongPassword(ownerPassword);
    if (pwdErr) errs.ownerPassword = pwdErr;

    if (!confirmPassword) {
      errs.confirmPassword = "Please confirm your password.";
    } else if (confirmPassword !== ownerPassword) {
      errs.confirmPassword = "Passwords do not match.";
    }

    if (!subErr) {
      if (subStatus.checking) {
        errs.subdomain = "Checking subdomain availability, please wait a moment.";
      } else if (subStatus.available === false) {
        errs.subdomain = subStatus.reason || "This subdomain is already taken.";
      } else if (subStatus.available !== true) {
        setCheckingStep1(true);
        try {
          const checkRes = await platformAPI.checkSubdomain(cleanSub);
          const avail = Boolean(checkRes.data?.available);
          setSubStatus({
            checking: false,
            available: avail,
            reason: checkRes.data?.reason || "",
          });
          if (!avail) {
            errs.subdomain = checkRes.data?.reason || "This subdomain is not available.";
          }
        } catch {
          errs.subdomain = "Could not verify subdomain availability. Ensure API server is running.";
        } finally {
          setCheckingStep1(false);
        }
      }
    }

    setFieldErrors(errs);
    const firstErr = Object.values(errs).find(Boolean);
    if (firstErr) {
      setError(firstErr);
      return false;
    }
    setError("");
    return true;
  };

  const validateStep2 = () => {
    const errs = {};
    const pErr = validateHexColor(primaryColor, "Primary Brand Color");
    if (pErr) errs.primaryColor = pErr;
    const aErr = validateHexColor(accentColor, "Accent Color");
    if (aErr) errs.accentColor = aErr;
    setFieldErrors((prev) => ({ ...prev, ...errs }));
    const firstErr = Object.values(errs).find(Boolean);
    if (firstErr) {
      setError(firstErr);
      return false;
    }
    setError("");
    return true;
  };

  const handleStepClick = async (targetStep) => {
    if (targetStep === step) return;
    if (targetStep < step) {
      setError("");
      setStep(targetStep);
      return;
    }
    if (step === 1) {
      const ok1 = await validateStep1();
      if (!ok1) return;
      if (targetStep === 3) {
        if (!validateStep2()) return;
      }
      setStep(targetStep);
      return;
    }
    if (step === 2 && targetStep === 3) {
      if (!validateStep2()) return;
      setStep(3);
    }
  };

  const handleLaunch = async () => {
    const ok1 = await validateStep1();
    if (!ok1) {
      setStep(1);
      return;
    }
    if (!validateStep2()) {
      setStep(2);
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const starterMenu = seedStarterMenu
        ? selectedTheme.menu.map((m) => ({
            name: m.n,
            description: m.d,
            price: m.p,
            category: m.cat,
            isVeg: Boolean(m.veg),
            isSpicy: (m.spice || 0) >= 2,
            isBestseller: Boolean(m.tag),
            imgKey: m.img || "d1",
          }))
        : [];

      const res = await platformAPI.onboard({
        name: name.trim(),
        subdomain: slugifySub(subdomain),
        cuisine: cuisine.trim() || selectedTheme.cuisine,
        tagline: tagline.trim() || selectedTheme.tagline,
        headline: headline.trim() || selectedTheme.headline,
        sub: selectedTheme.sub,
        address: address.trim(),
        phone: phone.trim(),
        ownerName: ownerName.trim(),
        ownerEmail: ownerEmail.trim(),
        ownerPassword,
        plan,
        seedStarterMenu,
        starterMenu,
        themeConfig: {
          themeId: selectedTheme.id,
          primaryColor,
          accentColor,
          bgColor: selectedTheme.c.bg,
          darkColor: selectedTheme.c.dark,
          cornerRadius: selectedTheme.r,
          promoCode: selectedTheme.promo?.code || "WELCOME15",
          announcementText: selectedTheme.promo?.t || "Flat 15% off your first online order",
        },
      });

      const d = res.data;
      setMerchantSession({
        token: d.token,
        user: d.owner,
        tenantId: d.tenant.tenantId,
        restaurantId: d.restaurant._id,
        name: d.tenant.name,
      });
      setLaunched(d);
    } catch (err) {
      setError(err.message || "Failed to provision restaurant.");
    } finally {
      setSubmitting(false);
    }
  };

  if (launched) {
    const tid = launched.tenant.tenantId;
    return (
      <div className="min-h-screen py-12 px-6" style={{ background: "var(--bg)" }}>
        <div className="max-w-[780px] mx-auto card">
          <div className="card-b p-8 text-center">
            <div className="w-16 h-16 rounded-full mx-auto grid place-items-center text-white mb-4" style={{ background: "#16a34a" }}>
              <Icon name="check" size={30} />
            </div>
            <span className="badge ok">Provisioned &amp; Live</span>
            <h1 className="text-[30px] font-bold mt-3">{launched.tenant.name} is Ready!</h1>
            <p className="text-ink-3 mt-2">
              Isolated database <code>{launched.tenant.dbName}</code> created with{" "}
              <b>{launched.categoriesCount} categories</b> and <b>{launched.itemsCount} dishes</b>.
            </p>

            <div className="card mt-6 text-left">
              <div className="card-b flex flex-col gap-2 text-sm2">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-3">Path Storefront URL</span>
                  <Link href={`/site/${tid}/homepage`} className="font-b underline">/site/{tid}/homepage</Link>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-3">Local Subdomain URL</span>
                  <a href={`http://${tid}.localhost:3000`} className="font-b underline">{tid}.localhost:3000</a>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-3">Theme Active</span>
                  <b>{selectedTheme.name} ({selectedTheme.id})</b>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-3">Merchant Session</span>
                  <b>Logged in as {launched.owner.email}</b>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 flex-wrap mt-8">
              <Link href={`/site/${tid}/homepage`} className="btn primary lg">
                <Icon name="globe" size={17} /> Open Live Restaurant Website
              </Link>
              <Link href="/merchant-admin/dashboard" className="btn lg">
                <Icon name="grid" size={17} /> Open Merchant Admin
              </Link>
              <Link href="/merchant-admin/store-theme-editor" className="btn lg">
                <Icon name="palette" size={17} /> Customize Theme
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-6" style={{ background: "var(--bg)" }}>
      <div className="max-w-[1120px] mx-auto">
        <div className="flex items-center justify-between gap-4 flex-wrap mb-8">
          <div className="flex items-center gap-3">
            <span className="sq lg" style={{ background: "var(--pri)", color: "#fff" }}><b>S</b></span>
            <div>
              <h1 className="text-[24px] font-bold">Launch Your Restaurant Storefront</h1>
              <p className="text-sm2 text-ink-3">Self-serve tenant provisioning · {THEMES.length} industry themes · isolated database</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/merchant-login" className="btn sm">Merchant Login</Link>
            <Link href="/" className="btn sm">Platform Hub</Link>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {[
            [1, "1. Restaurant & Owner"],
            [2, "2. Pick & Brand Theme"],
            [3, "3. Plan & Launch"],
          ].map(([n, label]) => (
            <button
              key={n}
              type="button"
              onClick={() => handleStepClick(n)}
              className={`chip ${step === n ? "on" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        {error && (
          <div className="card mb-5" style={{ borderColor: "#dc2626", background: "#fef2f2" }}>
            <div className="card-b flex items-center gap-2 text-[#991b1b]">
              <Icon name="alert" size={18} />
              <b>{error}</b>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="card">
            <div className="card-h"><h3>Step 1 · Restaurant &amp; Owner Account</h3></div>
            <div className="card-b form">
              <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Restaurant Name *</label>
                  <input
                    className="inp"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setFieldErrors((p) => ({ ...p, name: null }));
                    }}
                    placeholder="e.g. Spice Garden Kitchen"
                  />
                  {fieldErrors.name && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.name}</div>}
                </div>
                <div className="field">
                  <label>Subdomain URL *</label>
                  <div className="flex items-center gap-2">
                    <input
                      className="inp flex-1"
                      required
                      value={subdomain}
                      onChange={(e) => {
                        setSubManual(true);
                        setSubdomain(slugifySub(e.target.value));
                        setFieldErrors((p) => ({ ...p, subdomain: null }));
                      }}
                      placeholder="spice-garden-kitchen"
                    />
                    <span className="text-xs2 text-ink-3">.sapienceresto.com</span>
                  </div>
                  {fieldErrors.subdomain ? (
                    <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.subdomain}</div>
                  ) : subdomain.length >= 3 && (
                    <div className="text-xs2 mt-1">
                      {subStatus.checking ? (
                        <span className="text-ink-3">Checking availability…</span>
                      ) : subStatus.available === true ? (
                        <span style={{ color: "#15803d" }}>Available: {subdomain}.sapienceresto.com</span>
                      ) : subStatus.available === false ? (
                        <span style={{ color: "#b91c1c" }}>{subStatus.reason}</span>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mob:grid-cols-1">
                <div className="field">
                  <label>Cuisine Type *</label>
                  <input
                    className="inp"
                    required
                    value={cuisine}
                    onChange={(e) => {
                      setCuisine(e.target.value);
                      setFieldErrors((p) => ({ ...p, cuisine: null }));
                    }}
                    placeholder="e.g. North Indian, Italian, Sushi"
                  />
                  {fieldErrors.cuisine && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.cuisine}</div>}
                </div>
                <div className="field">
                  <label>Phone Number *</label>
                  <input
                    className="inp"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setFieldErrors((p) => ({ ...p, phone: null }));
                    }}
                    placeholder="e.g. +1 555 234 5678"
                  />
                  {fieldErrors.phone && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.phone}</div>}
                </div>
                <div className="field">
                  <label>Full Restaurant Address *</label>
                  <input
                    className="inp"
                    required
                    value={address}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setFieldErrors((p) => ({ ...p, address: null }));
                    }}
                    placeholder="Street, City, State / Country"
                  />
                  {fieldErrors.address && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.address}</div>}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4 tab:grid-cols-2 mob:grid-cols-1">
                <div className="field">
                  <label>Owner Full Name *</label>
                  <input
                    className="inp"
                    required
                    value={ownerName}
                    onChange={(e) => {
                      setOwnerName(e.target.value);
                      setFieldErrors((p) => ({ ...p, ownerName: null }));
                    }}
                    placeholder="Full name"
                  />
                  {fieldErrors.ownerName && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.ownerName}</div>}
                </div>
                <div className="field">
                  <label>Owner Email *</label>
                  <input
                    className="inp"
                    type="email"
                    required
                    value={ownerEmail}
                    onChange={(e) => {
                      setOwnerEmail(e.target.value);
                      setFieldErrors((p) => ({ ...p, ownerEmail: null }));
                    }}
                    placeholder="owner@yourrestaurant.com"
                  />
                  {fieldErrors.ownerEmail && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.ownerEmail}</div>}
                </div>
                <div className="field">
                  <label>Password (8+ chars, Aa1@) *</label>
                  <input
                    className="inp"
                    type="password"
                    required
                    value={ownerPassword}
                    onChange={(e) => {
                      setOwnerPassword(e.target.value);
                      setFieldErrors((p) => ({ ...p, ownerPassword: null }));
                    }}
                    placeholder="Min 8 chars (Aa1@)"
                  />
                  {fieldErrors.ownerPassword && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.ownerPassword}</div>}
                </div>
                <div className="field">
                  <label>Confirm Password *</label>
                  <input
                    className="inp"
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      setFieldErrors((p) => ({ ...p, confirmPassword: null }));
                    }}
                    placeholder="Re-enter password"
                  />
                  {fieldErrors.confirmPassword && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.confirmPassword}</div>}
                </div>
              </div>

              <div className="flex justify-end mt-2">
                <button
                  type="button"
                  disabled={checkingStep1}
                  className="btn primary lg"
                  onClick={async () => {
                    const ok = await validateStep1();
                    if (ok) setStep(2);
                  }}
                >
                  {checkingStep1 ? "Checking…" : "Choose Storefront Theme"} <Icon name="arrowR" size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-5">
            <div className="card">
              <div className="card-h">
                <h3>Step 2 · Pick a Storefront Theme ({THEMES.length} Templates)</h3>
                <span className="badge ok">Selected: {selectedTheme.name}</span>
              </div>
              <div className="card-b">
                <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", maxHeight: 420, overflowY: "auto" }}>
                  {THEMES.map((t) => (
                    <div
                      key={t.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => selectTheme(t)}
                      onKeyDown={(e) => e.key === "Enter" && selectTheme(t)}
                      className={`thc ${themeId === t.id ? "sel" : ""}`}
                    >
                      <div className="pv" style={{ height: 110 }}>
                        <div className="pimg" style={{ height: "100%" }}><img src={timg(t, "hero")} alt={t.name} loading="lazy" /></div>
                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,.78),transparent 65%)" }} />
                        <div style={{ position: "absolute", left: 10, bottom: 8, right: 10, color: "#fff", fontFamily: t.fd, fontSize: 16 }}>
                          {t.name}
                        </div>
                        {themeId === t.id && <span className="badge ok" style={{ position: "absolute", top: 8, left: 8 }}>Selected</span>}
                      </div>
                      <div className="p-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs2 font-b">{t.cuisine}</span>
                        <div className="sw3">{[t.c.pri, t.c.acc, t.c.bg].map((c) => <i key={c} style={{ background: c }} />)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-h"><h3>Customize Brand Identity</h3></div>
              <div className="card-b form">
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <div className="field">
                    <label>Primary Brand Color</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={/^#[0-9a-fA-F]{6}$/.test(primaryColor) ? primaryColor : selectedTheme.c.pri} onChange={(e) => setPrimaryColor(e.target.value)} className="w-10 h-10 rounded border" />
                      <input className="inp flex-1" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
                    </div>
                    {fieldErrors.primaryColor && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.primaryColor}</div>}
                  </div>
                  <div className="field">
                    <label>Accent Color</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={/^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : selectedTheme.c.acc} onChange={(e) => setAccentColor(e.target.value)} className="w-10 h-10 rounded border" />
                      <input className="inp flex-1" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
                    </div>
                    {fieldErrors.accentColor && <div className="text-xs2 mt-1" style={{ color: "#b91c1c" }}>{fieldErrors.accentColor}</div>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mob:grid-cols-1">
                  <div className="field">
                    <label>Tagline (optional)</label>
                    <input className="inp" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder={selectedTheme.tagline} />
                  </div>
                  <div className="field">
                    <label>Hero Headline (optional)</label>
                    <input className="inp" value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder={selectedTheme.headline} />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <button type="button" className="btn ghost" onClick={() => setStep(1)}><Icon name="arrowL" size={16} /> Back</button>
                  <button type="button" className="btn primary lg" onClick={() => validateStep2() && setStep(3)}>Continue to Plan <Icon name="arrowR" size={16} /></button>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="card">
            <div className="card-h"><h3>Step 3 · Choose Plan &amp; Provision Store</h3></div>
            <div className="card-b">
              <div className="grid grid-cols-3 gap-4 mob:grid-cols-1 mb-6">
                {PLANS.map((p) => (
                  <div
                    key={p.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setPlan(p.id)}
                    onKeyDown={(e) => e.key === "Enter" && setPlan(p.id)}
                    className={`card cursor-pointer ${plan === p.id ? "sel" : ""}`}
                    style={{ borderColor: plan === p.id ? "var(--pri)" : undefined, borderWidth: plan === p.id ? 2 : 1 }}
                  >
                    <div className="card-b">
                      <div className="flex items-center justify-between">
                        <b className="text-[17px]">{p.name}</b>
                        {p.badge && <span className="badge ok">{p.badge}</span>}
                      </div>
                      <div className="text-[24px] font-bold mt-2">{p.price}</div>
                      <p className="text-sm2 text-ink-3 mt-2">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <label className="srow mb-6 cursor-pointer">
                <input type="checkbox" checked={seedStarterMenu} onChange={(e) => setSeedStarterMenu(e.target.checked)} />
                <div>
                  <b>Pre-populate starter menu ({selectedTheme.menu.length} {selectedTheme.cuisine} dishes)</b>
                  <div className="text-xs2 text-ink-3">You can edit, add, or delete any dish anytime in Merchant Admin.</div>
                </div>
              </label>

              <div className="flex items-center justify-between">
                <button type="button" className="btn ghost" onClick={() => setStep(2)}><Icon name="arrowL" size={16} /> Back</button>
                <button type="button" disabled={submitting} className="btn primary lg" onClick={handleLaunch}>
                  <Icon name="sparkle" size={17} />
                  {submitting ? "Provisioning Isolated DB & Website…" : "Launch My Restaurant Website"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LaunchPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading launch wizard…</div>}>
      <LaunchWizardInner />
    </Suspense>
  );
}

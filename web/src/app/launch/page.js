"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Icon from "@/components/ui/Icon";
import {
  getThemeCategory,
  isDarkTheme,
  THEMES,
  themeClass,
  themeVars,
  timg,
} from "@/lib/themes";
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
  {
    id: "starter",
    name: "Starter",
    price: "$39/mo",
    desc: "Online ordering website + 30 themes + isolated DB + Stripe checkout",
    bullets: ["Custom subdomain storefront", "Menu & Order Inbox", "Promo coupons"],
  },
  {
    id: "growth",
    name: "Growth",
    price: "$79/mo",
    badge: "Most Popular",
    desc: "Custom domain + Cloud POS + Socket.io KDS + Loyalty & Reservations",
    bullets: ["Everything in Starter", "Cloud POS + Live KDS + QR Tables", "Custom domain + CRM & Loyalty"],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$199/mo",
    desc: "Multi-location + White-label Customer Mobile App + Priority SLA",
    bullets: ["Everything in Growth", "White-label Flutter Mobile App", "Control Plane SLA & Entitlements"],
  },
];

const THEME_FILTERS = [
  ["all", "All 30"],
  ["casual", "Casual"],
  ["fine", "Fine Dining"],
  ["quick", "Quick Service"],
  ["cafe", "Café"],
  ["grill", "Grill & BBQ"],
  ["dark", "Dark UI"],
];

function slugifySub(val) {
  return String(val || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}

function getPasswordStrength(pwd = "") {
  if (!pwd) return { score: 0, label: "", cls: "" };
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/\d/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (score <= 2) return { score, pct: 35, label: "Weak — add upper, number & symbol", cls: "bad" };
  if (score <= 4) return { score, pct: 70, label: "Almost there — meet all 5 checks", cls: "warn" };
  return { score, pct: 100, label: "Strong password", cls: "ok" };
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
  const [showPassword, setShowPassword] = useState(false);

  const [themeFilter, setThemeFilter] = useState("all");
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

  const filteredThemes = useMemo(() => {
    return THEMES.filter((t) => {
      if (themeFilter === "dark") return isDarkTheme(t);
      if (themeFilter !== "all") return getThemeCategory(t) === themeFilter;
      return true;
    });
  }, [themeFilter]);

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
      if (targetStep === 3 && !validateStep2()) return;
      setStep(targetStep);
      return;
    }
    if (step === 2 && targetStep === 3) {
      if (!validateStep2()) return;
      setStep(3);
    }
  };

  const handleStep1Submit = async (e) => {
    e.preventDefault();
    const ok = await validateStep1();
    if (ok) setStep(2);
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

  const previewTheme = {
    ...selectedTheme,
    name: name.trim() || selectedTheme.name,
    tagline: tagline.trim() || selectedTheme.tagline,
    headline: headline.trim() || selectedTheme.headline,
    c: {
      ...selectedTheme.c,
      ...(validateHexColor(primaryColor) ? {} : { pri: primaryColor }),
      ...(validateHexColor(accentColor) ? {} : { acc: accentColor }),
    },
  };
  const brandWords = previewTheme.name.split(/\s+/);
  const pct = step === 1 ? 33 : step === 2 ? 66 : 100;
  const pwdStrength = getPasswordStrength(ownerPassword);

  if (launched) {
    const tid = launched.tenant.tenantId;
    return (
      <div className="vp-page">
        <div className="min-h-[100dvh] grid place-items-center p-6" style={{ background: "radial-gradient(800px 420px at 50% 0, rgba(14,143,138,.12), transparent 70%), var(--bg)" }}>
          <div className="max-w-[820px] w-full card" style={{ borderRadius: "24px", boxShadow: "var(--sh-3)" }}>
            <div className="card-b p-8 mob:p-5 text-center">
              <div className="w-16 h-16 rounded-full mx-auto grid place-items-center text-white mb-4" style={{ background: "var(--ok)" }}>
                <Icon name="check" size={30} />
              </div>
              <span className="badge ok">Provisioned &amp; Live</span>
              <h1 className="display text-[34px] mob:text-[26px] mt-3">{launched.tenant.name} is Ready!</h1>
              <p className="text-ink-3 mt-2">
                Isolated database <code>{launched.tenant.dbName}</code> created with{" "}
                <b>{launched.categoriesCount} categories</b>, <b>{launched.itemsCount} dishes</b>, <b>6 QR tables</b>, and <b>3 KDS stations</b>.
              </p>

              <div className="grid grid-cols-2 mob:grid-cols-1 gap-4 mt-6 text-left items-center">
                <div className="tc-shot" style={{ borderRadius: "16px", padding: "12px 12px 0" }}>
                  <div className="tc-bar"><i /><i /><i /><span>{tid}.sapienceresto.com</span></div>
                  <div className="tc-desk">
                    <img src={`/img/catalog/${selectedTheme.id}-d.jpg`} alt={launched.tenant.name} />
                  </div>
                </div>
                <div className="card">
                  <div className="card-b flex flex-col gap-3 text-sm2">
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-3">Storefront Path</span>
                      <Link href={`/site/${tid}/homepage`} className="font-b underline">/site/{tid}/homepage</Link>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-3">Active Theme</span>
                      <b>{selectedTheme.name}</b>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-3">SaaS Plan</span>
                      <span className="badge pri uppercase">{launched.tenant.plan}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-ink-3">Owner Session</span>
                      <b className="truncate">{launched.owner.email}</b>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 flex-wrap mt-8">
                <Link href={`/site/${tid}/homepage`} className="btn primary lg">
                  <Icon name="globe" size={17} /> Open Live Website
                </Link>
                <Link href="/merchant-admin/dashboard" className="btn lg">
                  <Icon name="grid" size={17} /> Merchant Admin
                </Link>
                <Link href="/merchant-admin/store-theme-editor" className="btn lg">
                  <Icon name="palette" size={17} /> Customize Theme
                </Link>
                <Link href="/pos/pos-order-builder" className="btn lg">
                  <Icon name="monitor" size={17} /> Cloud POS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="vp-page">
      <div className="ob">
        {/* Left Sticky Onboarding Rail */}
        <aside className="ob-rail">
          <Link className="ob-brand" href="/">
            <span className="logo">S</span>
            <div>
              <b>Sapience</b>
              <small>RestaurantCloud Setup</small>
            </div>
          </Link>

          <div className="ob-prog">
            <div className="flex items-center justify-between">
              <span className="text-xs2">Setup progress</span>
              <b>{pct}%</b>
            </div>
            <div className="bar2"><i style={{ width: `${pct}%` }} /></div>
            <div className="text-xs2 mt-2" style={{ opacity: 0.72 }}>
              Step {step} of 3 · {step === 1 ? "Details" : step === 2 ? "Theme & Brand" : "Launch Store"}
            </div>
          </div>

          <nav className="ob-steps" aria-label="Onboarding steps">
            <div className="ob-grp">Store Setup</div>
            {[
              [1, "Restaurant & Owner", "Identity, domain slug & login"],
              [2, "Theme & Brand", `${THEMES.length} templates & brand colors`],
              [3, "Plan & Provision", "Plan tier & instant DB creation"],
            ].map(([n, label]) => {
              const isDone = n < step;
              const isCurrent = n === step;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => handleStepClick(n)}
                  className={`ob-step w-full text-left border-0 bg-transparent ${isCurrent ? "on" : isDone ? "done" : ""}`}
                >
                  <span className="dot2">{isDone ? "✓" : n}</span>
                  <span className="lb">{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto pt-4 space-y-2 text-xs2" style={{ color: "#9AA9AC" }}>
            <div className="ob-prog" style={{ padding: "12px" }}>
              <b style={{ fontSize: "12px", display: "block", marginBottom: "6px" }}>Auto-Provisioned Stack</b>
              <div className="space-y-1">
                <div>• Isolated MongoDB tenant DB</div>
                <div>• Live menu + welcome coupon</div>
                <div>• 6 Dine-In QR floor tables</div>
                <div>• 3 Socket.io KDS stations</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="ob-main">
          <header className="ob-top">
            <div className="flex items-center gap-2 text-sm2 text-ink-3">
              <Link href="/" className="hide-m">Sapience Cloud</Link>
              <span className="hide-m"><Icon name="chevR" size={12} /></span>
              <b style={{ color: "var(--ink)" }}>Launch Wizard</b>
            </div>

            <div className="ob-mprog only-m"><i style={{ width: `${pct}%` }} /></div>

            <div className="ml-auto flex items-center gap-2">
              {subdomain.length >= 3 && subStatus.available === true && (
                <span className="badge ok hide-m">{subdomain}.sapienceresto.com</span>
              )}
              <Link href="/merchant-login" className="btn ghost sm">Merchant Sign In</Link>
              <Link href="/" className="btn sm">Platform Hub</Link>
            </div>
          </header>

          <div className="ob-body">
            <div className="ob-center">
              <div className="ob-kick">
                <span>Step 0{step}</span>
                {step === 1 ? "Account & Storefront" : step === 2 ? "Visual Design" : "Plan & Go Live"}
              </div>
              <h1 className="ob-title">
                {step === 1
                  ? "Configure your restaurant & owner account"
                  : step === 2
                    ? "Choose your storefront theme & colors"
                    : "Select your plan & launch live"}
              </h1>
              <p className="ob-sub">
                {step === 1
                  ? "Every restaurant runs in its own isolated database with dedicated URL routing and owner credentials."
                  : step === 2
                    ? `Pick from ${THEMES.length} designer restaurant templates. Preview changes live on the right.`
                    : "Review your plan tier and provision your live website, Merchant Admin, POS & Kitchen Display."}
              </p>

              {error && (
                <div className="alert bad mb-5" role="alert">
                  <Icon name="alert" size={18} />
                  <div>
                    <b>Please check the form</b>
                    <span>{error}</span>
                  </div>
                </div>
              )}

              {/* STEP 1 */}
              {step === 1 && (
                <form onSubmit={handleStep1Submit} noValidate>
                  <div className="ob-card">
                    <div className="form">
                      <div className="grid grid-cols-2 mob:grid-cols-1 gap-4">
                        <div className={`field req ${fieldErrors.name ? "err" : ""}`}>
                          <label htmlFor="launch-name">Restaurant Name</label>
                          <input
                            id="launch-name"
                            name="organization"
                            autoComplete="organization"
                            className="inp"
                            required
                            value={name}
                            onChange={(e) => {
                              setName(e.target.value);
                              setFieldErrors((p) => ({ ...p, name: null }));
                            }}
                            placeholder="e.g. Spice Garden Kitchen"
                          />
                          {fieldErrors.name && <div className="hint">{fieldErrors.name}</div>}
                        </div>

                        <div className={`field req ${fieldErrors.subdomain ? "err" : ""}`}>
                          <label htmlFor="launch-subdomain">Subdomain Slug</label>
                          <div className="inp-g">
                            <input
                              id="launch-subdomain"
                              name="subdomain"
                              spellCheck={false}
                              autoCapitalize="none"
                              className="inp"
                              required
                              value={subdomain}
                              onChange={(e) => {
                                setSubManual(true);
                                setSubdomain(slugifySub(e.target.value));
                                setFieldErrors((p) => ({ ...p, subdomain: null }));
                              }}
                              placeholder="spice-garden"
                            />
                            <span className="suf">.sapienceresto.com</span>
                          </div>
                          {fieldErrors.subdomain ? (
                            <div className="hint">{fieldErrors.subdomain}</div>
                          ) : subdomain.length >= 3 && (
                            <div className="hint">
                              {subStatus.checking ? (
                                <span>Checking availability…</span>
                              ) : subStatus.available === true ? (
                                <span className="ok-t font-semibold">Available: {subdomain}.sapienceresto.com</span>
                              ) : subStatus.available === false ? (
                                <span className="bad-t font-semibold">{subStatus.reason}</span>
                              ) : null}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 mob:grid-cols-1 gap-4">
                        <div className={`field req ${fieldErrors.cuisine ? "err" : ""}`}>
                          <label htmlFor="launch-cuisine">Cuisine Type</label>
                          <input
                            id="launch-cuisine"
                            name="cuisine"
                            className="inp"
                            required
                            value={cuisine}
                            onChange={(e) => {
                              setCuisine(e.target.value);
                              setFieldErrors((p) => ({ ...p, cuisine: null }));
                            }}
                            placeholder="e.g. North Indian, Italian, Sushi"
                          />
                          {fieldErrors.cuisine && <div className="hint">{fieldErrors.cuisine}</div>}
                        </div>

                        <div className={`field req ${fieldErrors.phone ? "err" : ""}`}>
                          <label htmlFor="launch-phone">Business Phone</label>
                          <input
                            id="launch-phone"
                            name="tel"
                            type="tel"
                            autoComplete="tel"
                            className="inp"
                            required
                            value={phone}
                            onChange={(e) => {
                              setPhone(e.target.value);
                              setFieldErrors((p) => ({ ...p, phone: null }));
                            }}
                            placeholder="e.g. +1 555 234 5678"
                          />
                          {fieldErrors.phone && <div className="hint">{fieldErrors.phone}</div>}
                        </div>
                      </div>

                      <div className={`field req ${fieldErrors.address ? "err" : ""}`}>
                        <label htmlFor="launch-address">Full Restaurant Address</label>
                        <input
                          id="launch-address"
                          name="street-address"
                          autoComplete="street-address"
                          className="inp"
                          required
                          value={address}
                          onChange={(e) => {
                            setAddress(e.target.value);
                            setFieldErrors((p) => ({ ...p, address: null }));
                          }}
                          placeholder="Street address, City, State / Country"
                        />
                        {fieldErrors.address && <div className="hint">{fieldErrors.address}</div>}
                      </div>

                      <div className="dvd" />

                      <div className="grid grid-cols-2 mob:grid-cols-1 gap-4">
                        <div className={`field req ${fieldErrors.ownerName ? "err" : ""}`}>
                          <label htmlFor="launch-owner-name">Owner Full Name</label>
                          <input
                            id="launch-owner-name"
                            name="name"
                            autoComplete="name"
                            className="inp"
                            required
                            value={ownerName}
                            onChange={(e) => {
                              setOwnerName(e.target.value);
                              setFieldErrors((p) => ({ ...p, ownerName: null }));
                            }}
                            placeholder="Full name"
                          />
                          {fieldErrors.ownerName && <div className="hint">{fieldErrors.ownerName}</div>}
                        </div>

                        <div className={`field req ${fieldErrors.ownerEmail ? "err" : ""}`}>
                          <label htmlFor="launch-owner-email">Owner Email</label>
                          <input
                            id="launch-owner-email"
                            name="email"
                            type="email"
                            autoComplete="username"
                            spellCheck={false}
                            className="inp"
                            required
                            value={ownerEmail}
                            onChange={(e) => {
                              setOwnerEmail(e.target.value);
                              setFieldErrors((p) => ({ ...p, ownerEmail: null }));
                            }}
                            placeholder="owner@yourrestaurant.com"
                          />
                          {fieldErrors.ownerEmail && <div className="hint">{fieldErrors.ownerEmail}</div>}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 mob:grid-cols-1 gap-4">
                        <div className={`field req ${fieldErrors.ownerPassword ? "err" : ""}`}>
                          <label htmlFor="launch-password">Password</label>
                          <div className="pw-wrap">
                            <input
                              id="launch-password"
                              name="new-password"
                              type={showPassword ? "text" : "password"}
                              autoComplete="new-password"
                              enterKeyHint="next"
                              className="inp"
                              required
                              value={ownerPassword}
                              onChange={(e) => {
                                setOwnerPassword(e.target.value);
                                setFieldErrors((p) => ({ ...p, ownerPassword: null }));
                              }}
                              placeholder="Min 8 chars (Aa1@)"
                            />
                            <button
                              type="button"
                              className="pw-btn"
                              onClick={() => setShowPassword((v) => !v)}
                              aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                              {showPassword ? "Hide" : "Show"}
                            </button>
                          </div>
                          {ownerPassword && (
                            <div className="flex items-center gap-2 mt-1">
                              <div className={`prog sm ${pwdStrength.cls}`} style={{ width: "110px" }}>
                                <i style={{ width: `${pwdStrength.pct}%` }} />
                              </div>
                              <span className="text-xs2 text-ink-3">{pwdStrength.label}</span>
                            </div>
                          )}
                          {fieldErrors.ownerPassword && <div className="hint">{fieldErrors.ownerPassword}</div>}
                        </div>

                        <div className={`field req ${fieldErrors.confirmPassword ? "err" : ""}`}>
                          <label htmlFor="launch-confirm-password">Confirm Password</label>
                          <input
                            id="launch-confirm-password"
                            name="confirm-password"
                            type={showPassword ? "text" : "password"}
                            autoComplete="new-password"
                            enterKeyHint="done"
                            className="inp"
                            required
                            value={confirmPassword}
                            onChange={(e) => {
                              setConfirmPassword(e.target.value);
                              setFieldErrors((p) => ({ ...p, confirmPassword: null }));
                            }}
                            placeholder="Re-enter password"
                          />
                          {fieldErrors.confirmPassword && <div className="hint">{fieldErrors.confirmPassword}</div>}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="ob-nav">
                    <Link href="/" className="btn ghost">Back to Themes</Link>
                    <button type="submit" disabled={checkingStep1} className="btn primary lg">
                      <span>{checkingStep1 ? "Checking…" : "Choose Storefront Theme"}</span>
                      <Icon name="arrowR" size={16} />
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div className="space-y-5">
                  <div className="ob-card">
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-4">
                      <b>Select Template ({THEMES.length} Available)</b>
                      <span className="badge ok">Active: {selectedTheme.name}</span>
                    </div>

                    <div className="chips mb-4">
                      {THEME_FILTERS.map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          className={`chip ${themeFilter === key ? "on" : ""}`}
                          onClick={() => setThemeFilter(key)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(175px,1fr))", maxHeight: "360px", overflowY: "auto", paddingRight: "4px" }}>
                      {filteredThemes.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => selectTheme(t)}
                          className={`thc text-left ${themeId === t.id ? "sel" : ""}`}
                        >
                          <div className="pv" style={{ height: "100px" }}>
                            <div className="pimg" style={{ height: "100%" }}>
                              <img src={`/img/catalog/${t.id}-d.jpg`} alt={t.name} loading="lazy" />
                            </div>
                            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,.78),transparent 65%)" }} />
                            <div style={{ position: "absolute", left: 10, bottom: 8, right: 10, color: "#fff", fontFamily: t.fd, fontSize: 14 }}>
                              {t.name}
                            </div>
                            {themeId === t.id && <span className="badge ok" style={{ position: "absolute", top: 8, left: 8 }}>Selected</span>}
                          </div>
                          <div className="p-2 flex items-center justify-between gap-2">
                            <span className="text-xs2 font-b truncate">{t.cuisine}</span>
                            <div className="sw3">{[t.c.pri, t.c.acc, t.c.bg].map((c, idx) => <i key={`${c}-${idx}`} style={{ background: c }} />)}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="ob-card">
                    <div className="form">
                      <div className="flex items-center justify-between">
                        <b>Brand Palette &amp; Messaging</b>
                        <button
                          type="button"
                          className="btn xs"
                          onClick={() => selectTheme(selectedTheme)}
                        >
                          Reset to {selectedTheme.name} colors
                        </button>
                      </div>
                      <div className="grid grid-cols-2 mob:grid-cols-1 gap-4">
                        <div className={`field ${fieldErrors.primaryColor ? "err" : ""}`}>
                          <label htmlFor="launch-pri-color">Primary Brand Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              aria-label="Pick primary color"
                              value={/^#[0-9a-fA-F]{6}$/.test(primaryColor) ? primaryColor : selectedTheme.c.pri}
                              onChange={(e) => setPrimaryColor(e.target.value)}
                              className="w-10 h-10 rounded border"
                            />
                            <input
                              id="launch-pri-color"
                              className="inp flex-1"
                              value={primaryColor}
                              onChange={(e) => setPrimaryColor(e.target.value)}
                            />
                          </div>
                          {fieldErrors.primaryColor && <div className="hint">{fieldErrors.primaryColor}</div>}
                        </div>

                        <div className={`field ${fieldErrors.accentColor ? "err" : ""}`}>
                          <label htmlFor="launch-acc-color">Accent Color</label>
                          <div className="flex items-center gap-2">
                            <input
                              type="color"
                              aria-label="Pick accent color"
                              value={/^#[0-9a-fA-F]{6}$/.test(accentColor) ? accentColor : selectedTheme.c.acc}
                              onChange={(e) => setAccentColor(e.target.value)}
                              className="w-10 h-10 rounded border"
                            />
                            <input
                              id="launch-acc-color"
                              className="inp flex-1"
                              value={accentColor}
                              onChange={(e) => setAccentColor(e.target.value)}
                            />
                          </div>
                          {fieldErrors.accentColor && <div className="hint">{fieldErrors.accentColor}</div>}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 mob:grid-cols-1 gap-4">
                        <div className="field">
                          <label htmlFor="launch-tagline">Tagline (optional)</label>
                          <input
                            id="launch-tagline"
                            className="inp"
                            value={tagline}
                            onChange={(e) => setTagline(e.target.value)}
                            placeholder={selectedTheme.tagline}
                          />
                        </div>
                        <div className="field">
                          <label htmlFor="launch-headline">Hero Headline (optional)</label>
                          <input
                            id="launch-headline"
                            className="inp"
                            value={headline}
                            onChange={(e) => setHeadline(e.target.value)}
                            placeholder={selectedTheme.headline}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="ob-nav">
                    <button type="button" className="btn ghost" onClick={() => setStep(1)}>
                      <Icon name="arrowL" size={16} /> Back
                    </button>
                    <button type="button" className="btn primary lg" onClick={() => validateStep2() && setStep(3)}>
                      Continue to Plan <Icon name="arrowR" size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div className="space-y-5">
                  <div className="ob-card">
                    <div className="opts">
                      {PLANS.map((p) => (
                        <div
                          key={p.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setPlan(p.id)}
                          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setPlan(p.id)}
                          className={`opt ${plan === p.id ? "on" : ""}`}
                        >
                          <div className="flex items-center justify-between gap-3 flex-wrap pr-6">
                            <div>
                              <div className="flex items-center gap-2">
                                <b className="text-[16px]">{p.name}</b>
                                {p.badge && <span className="badge pri nd">{p.badge}</span>}
                              </div>
                              <div className="text-xs2 text-ink-3 mt-1">{p.desc}</div>
                            </div>
                            <b className="text-[20px]">{p.price}</b>
                          </div>
                          <div className="flex flex-wrap gap-3 mt-3 text-xs2 text-ink-2">
                            {p.bullets.map((b) => (
                              <span key={b} className="flex items-center gap-1">
                                <Icon name="check" size={13} /> {b}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <label className="srow mt-4 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={seedStarterMenu}
                        onChange={(e) => setSeedStarterMenu(e.target.checked)}
                      />
                      <div>
                        <div className="t">Pre-populate starter menu ({selectedTheme.menu.length} {selectedTheme.cuisine} dishes)</div>
                        <div className="d">You can add, edit, or delete dishes anytime in Merchant Admin.</div>
                      </div>
                    </label>
                  </div>

                  <div className="ob-nav">
                    <button type="button" className="btn ghost" onClick={() => setStep(2)}>
                      <Icon name="arrowL" size={16} /> Back
                    </button>
                    <button type="button" disabled={submitting} className="btn primary lg" onClick={handleLaunch}>
                      <Icon name="sparkle" size={17} />
                      <span>{submitting ? "Provisioning Isolated DB & Website…" : "Launch My Restaurant Website"}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky Live Storefront Preview */}
            <aside className="ob-side hide-t">
              <div className="ob-pv">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs2 font-b uppercase text-ink-3" style={{ letterSpacing: ".06em" }}>
                    Live storefront preview
                  </span>
                  <span className="badge pri nd">{selectedTheme.name}</span>
                </div>

                <div className="ob-frame">
                  <div className={themeClass(previewTheme)} style={themeVars(previewTheme)}>
                    <div className="ll-head" style={{ position: "static" }}>
                      <div className="in" style={{ height: "44px", padding: "0 12px", gap: "8px" }}>
                        <span className="ll-logo">
                          <span className="mk2" style={{ width: "26px", height: "26px", fontSize: "14px", borderRadius: "8px" }}>
                            {previewTheme.name[0]?.toUpperCase() || "S"}
                          </span>
                          <span className="w"><b style={{ fontSize: "14px" }}>{previewTheme.name}</b></span>
                        </span>
                        <span className="ll-circ" style={{ width: "26px", height: "26px", marginLeft: "auto" }}>
                          <Icon name="cart" size={12} />
                        </span>
                      </div>
                    </div>

                    <div style={{ position: "relative", height: "152px", color: "#fff", overflow: "hidden" }}>
                      <div className="pimg" style={{ position: "absolute", inset: 0, height: "100%" }}>
                        <img src={timg(previewTheme, "hero")} alt={previewTheme.name} />
                      </div>
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background: `linear-gradient(90deg, color-mix(in srgb, ${previewTheme.c.dark} 92%, transparent), transparent 85%)`,
                        }}
                      />
                      <div style={{ position: "relative", padding: "16px 14px" }}>
                        <div className="scr-t" style={{ fontSize: "15px", color: previewTheme.c.acc }}>
                          {previewTheme.tagline}
                        </div>
                        <div
                          style={{
                            fontFamily: previewTheme.fd,
                            fontWeight: previewTheme.fdw || 600,
                            fontSize: "21px",
                            lineHeight: 1.05,
                            marginTop: "2px",
                          }}
                        >
                          {brandWords[0]} {brandWords.length > 1 && <span style={{ color: previewTheme.c.acc }}>{brandWords.slice(1).join(" ")}</span>}
                        </div>
                        <span
                          className="ll-btn p"
                          style={{ height: "26px", padding: "0 10px", fontSize: "10px", marginTop: "10px" }}
                        >
                          Order online
                        </span>
                      </div>
                    </div>

                    <div style={{ padding: "10px 12px 12px", background: previewTheme.c.bg, color: previewTheme.c.ink }}>
                      <div style={{ fontSize: "9px", fontWeight: 900, letterSpacing: ".08em", textAlign: "center" }}>
                        POPULAR CATEGORIES
                      </div>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        {previewTheme.cats.slice(0, 4).map(([catName, key]) => (
                          <div key={catName} className="text-center" style={{ width: "48px" }}>
                            <div className="pimg" style={{ width: "38px", height: "38px", borderRadius: "50%", margin: "auto" }}>
                              <img src={timg(previewTheme, key)} alt={catName} loading="lazy" />
                            </div>
                            <div className="truncate" style={{ fontSize: "8px", fontWeight: 800, marginTop: "3px" }}>
                              {catName}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-xs2 text-ink-3 mt-2.5 flex items-center gap-1.5">
                  <Icon name="globe" size={13} />
                  <span className="truncate">{subdomain || "your-restaurant"}.sapienceresto.com</span>
                </div>
              </div>

              <div className="ob-help">
                <div className="flex items-center gap-2 font-b text-sm2">
                  <Icon name="shield" size={16} />
                  Isolated Multi-Tenant Security
                </div>
                <p className="text-xs2 text-ink-3 mt-1.5">
                  Your storefront, menu, orders, POS tickets &amp; customers live inside a dedicated database — completely separate from other tenants.
                </p>
              </div>
            </aside>
          </div>
        </div>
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

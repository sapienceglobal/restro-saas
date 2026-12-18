"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/interactive";
import { THEMES, money, themeClass, themeVars, timg } from "@/lib/themes";
import { getMerchantSession, platformAPI } from "@/lib/api";
import { validateCustomDomain, validateHexColor, validateHttpUrl, validateMoney } from "@/lib/validation";

export default function StoreThemeEditor() {
  const toast = useToast();
  const [session, setSession] = useState(null);
  const [store, setStore] = useState(null);
  const [id, setId] = useState(THEMES[0].id);
  const [primaryColor, setPrimaryColor] = useState(THEMES[0].c.pri);
  const [accentColor, setAccentColor] = useState(THEMES[0].c.acc);
  const [radius, setRadius] = useState(THEMES[0].r);
  const [tagline, setTagline] = useState("");
  const [headline, setHeadline] = useState("");
  const [announcementText, setAnnouncementText] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [heroBannerUrl, setHeroBannerUrl] = useState("");
  const [customDomain, setCustomDomain] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const s = getMerchantSession();
    setSession(s);
    if (!s) return;
    platformAPI
      .getMyStore()
      .then((res) => {
        const tenant = res.data?.tenant;
        if (!tenant) return;
        setStore(res.data);
        const tid = tenant.themeConfig?.themeId || THEMES[0].id;
        const base = THEMES.find((x) => x.id === tid) || THEMES[0];
        setId(base.id);
        setPrimaryColor(tenant.themeConfig?.primaryColor || base.c.pri);
        setAccentColor(tenant.themeConfig?.accentColor || base.c.acc);
        setRadius(Number(tenant.themeConfig?.cornerRadius ?? base.r));
        setTagline(tenant.tagline || base.tagline);
        setHeadline(tenant.headline || base.headline);
        setAnnouncementText(tenant.themeConfig?.announcementText || base.promo?.t || "");
        setLogoUrl(tenant.themeConfig?.logoUrl || "");
        setHeroBannerUrl(tenant.themeConfig?.heroBannerUrl || "");
        setCustomDomain(tenant.customDomain || "");
      })
      .catch(() => {});
  }, []);

  const base = THEMES.find((t) => t.id === id) || THEMES[0];
  const cur = {
    ...base,
    name: store?.tenant?.name || base.name,
    tagline: tagline || base.tagline,
    headline: headline || base.headline,
    r: radius,
    logoUrl: logoUrl.trim(),
    heroBannerUrl: heroBannerUrl.trim(),
    c: { ...base.c, pri: primaryColor || base.c.pri, acc: accentColor || base.c.acc },
  };

  const handleSelectTheme = (t) => {
    setId(t.id);
    setPrimaryColor(t.c.pri);
    setAccentColor(t.c.acc);
    setRadius(t.r);
  };

  const handlePublish = async () => {
    if (!session) {
      toast?.("Preview mode only — sign in as a Merchant to publish live.");
      return;
    }
    const err =
      validateHexColor(primaryColor, "Primary Brand Color") ||
      validateHexColor(accentColor, "Accent Color") ||
      validateMoney(radius, "Corner Radius", { min: 0, max: 32 }) ||
      validateHttpUrl(logoUrl, "Logo URL", { required: false }) ||
      validateHttpUrl(heroBannerUrl, "Hero Banner URL", { required: false }) ||
      validateCustomDomain(customDomain);
    if (err) {
      toast?.(err);
      return;
    }
    setSaving(true);
    try {
      await platformAPI.updateMyTheme({
        tagline,
        headline,
        themeConfig: {
          themeId: id,
          primaryColor,
          accentColor,
          cornerRadius: Number(radius),
          announcementText,
          logoUrl: logoUrl.trim(),
          heroBannerUrl: heroBannerUrl.trim(),
        },
      });
      if (customDomain !== (store?.tenant?.customDomain || "")) {
        await platformAPI.updateMyDomain({ customDomain });
      }
      toast?.("Theme published live to your storefront!");
    } catch (err) {
      toast?.(err.message || "Failed to publish theme");
    } finally {
      setSaving(false);
    }
  };

  const liveHref = store?.tenant?.tenantId ? `/site/${store.tenant.tenantId}/homepage` : `/storefront/${cur.id}/homepage`;

  return (
    <>
      {!session && (
        <div className="card mb-4" style={{ borderColor: "var(--pri)" }}>
          <div className="card-b flex items-center justify-between gap-3 flex-wrap">
            <div className="text-sm2">
              <b>Preview Mode:</b> Sign in as a Merchant to publish theme changes to a live restaurant database.
            </div>
            <div className="flex items-center gap-2">
              <Link href="/merchant-login" className="btn sm primary">Merchant Login</Link>
              <Link href="/launch" className="btn sm">Launch New Store</Link>
            </div>
          </div>
        </div>
      )}

      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Store themes {store?.tenant?.name ? `· ${store.tenant.name}` : ""}</h1>
          <div className="sub">
            {cur.name} uses theme <b>{base.name}</b> · choose from {THEMES.length} professionally designed templates
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Link className="btn" href={liveHref} target="_blank">
            <Icon name="eye" size={17} />
            <span>{store?.tenant ? "Open Live Website" : "Preview website"}</span>
          </Link>
          <button type="button" disabled={saving} onClick={handlePublish} className="btn primary">
            <Icon name="globe" size={17} />
            <span>{saving ? "Publishing…" : "Publish Live"}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", maxHeight: 420, overflowY: "auto" }}>
        {THEMES.map((t) => (
          <div
            key={t.id}
            role="button"
            tabIndex={0}
            aria-pressed={t.id === id}
            className={`thc ${t.id === id ? "sel" : ""}`}
            onClick={() => handleSelectTheme(t)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && handleSelectTheme(t)}
          >
            <div className="pv">
              <div className="pimg" style={{ height: "100%" }}><img src={timg(t, "hero")} alt={t.name} loading="lazy" /></div>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,.75),transparent 60%)" }} />
              <div style={{ position: "absolute", left: 14, bottom: 12, right: 14, color: "#fff", fontFamily: t.fd, fontSize: 20, lineHeight: 1.1 }}>{t.name}</div>
              {t.id === id && <span className="badge ok" style={{ position: "absolute", top: 12, left: 12 }}>Active</span>}
            </div>
            <div className="card-b flex items-center justify-between gap-2">
              <div><div className="text-sm2 font-b">{t.cuisine}</div><div className="text-xs2 text-ink-3">{t.id}</div></div>
              <div className="sw3">{[t.c.pri, t.c.acc, t.c.bg, t.c.dark].map((c, k) => <i key={k} style={{ background: c }} />)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 mt-6 grid-cols-[340px_minmax(0,1fr)] tab:grid-cols-1">
        <div className="card">
          <div className="card-h"><h3>Customize {cur.name}</h3></div>
          <div className="card-b form">
            <div className="field">
              <label>Primary Brand Color</label>
              <div className="flex items-center gap-2">
                <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="w-9 h-9 rounded border" />
                <input className="inp flex-1" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label>Accent Color</label>
              <div className="flex items-center gap-2">
                <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} className="w-9 h-9 rounded border" />
                <input className="inp flex-1" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
              </div>
            </div>
            <div className="field">
              <label>Tagline</label>
              <input className="inp" value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder={base.tagline} />
            </div>
            <div className="field">
              <label>Hero Headline</label>
              <input className="inp" value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder={base.headline} />
            </div>
            <div className="field">
              <label>Corner Radius ({radius}px)</label>
              <input type="range" min="0" max="24" value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
            </div>
            <div className="field">
              <label>Logo Image URL (optional)</label>
              <input className="inp" value={logoUrl} onChange={(e) => setLogoUrl(e.target.value)} placeholder="https://.../logo.png" />
            </div>
            <div className="field">
              <label>Hero Banner Image URL (optional)</label>
              <input className="inp" value={heroBannerUrl} onChange={(e) => setHeroBannerUrl(e.target.value)} placeholder="https://.../hero.jpg" />
            </div>
            <div className="field">
              <label>Custom Domain (optional)</label>
              <input className="inp" value={customDomain} onChange={(e) => setCustomDomain(e.target.value)} placeholder="orders.myrestaurant.com" />
            </div>
          </div>
        </div>

        <div className="card" style={{ overflow: "hidden" }}>
          <div className="mock-bar">
            <i /><i /><i />
            <span className="text-xs2 text-ink-3" style={{ margin: "auto" }}>
              {store?.tenant?.customDomain || (store?.tenant?.subdomain ? `${store.tenant.subdomain}.sapienceresto.com` : `${base.id}.sapienceresto.com`)}
            </span>
          </div>
          <div className={themeClass(cur)} style={themeVars(cur)}>
            <div className="sf-nav" style={{ position: "static" }}>
              <div className="sf-in in" style={{ height: 60 }}>
                <span className="sf-brand">
                  <span className="mono-logo" style={{ width: 32, height: 32, fontSize: 16, overflow: "hidden" }}>
                    {cur.logoUrl ? <img src={cur.logoUrl} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : cur.name[0]}
                  </span>
                  <span className="nm" style={{ fontSize: 17 }}>{cur.name}</span>
                </span>
                <span className="ml-auto sf-cart" style={{ height: 34 }}><Icon name="bag" size={15} />Order</span>
              </div>
            </div>
            <div style={{ position: "relative", height: 280, color: "#fff" }}>
              <div className="pimg" style={{ position: "absolute", inset: 0, height: "100%" }}><img src={cur.heroBannerUrl || timg(cur, "hero")} alt="" /></div>
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg,color-mix(in srgb,${cur.c.dark} 88%,transparent),transparent 75%)` }} />
              <div style={{ position: "relative", padding: "40px 28px", maxWidth: 460 }}>
                <div className="lbl-up" style={{ color: cur.c.acc }}>{cur.tagline}</div>
                <div className="td mt-2" style={{ fontSize: 32 }}>{cur.headline}</div>
                <div className="flex items-center gap-2 mt-4">
                  <span className="btn primary sm">Order online</span>
                  <span className="btn sm acc">Reserve</span>
                </div>
              </div>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-4 gap-3 mob:grid-cols-2">
                {cur.menu.slice(0, 4).map((m) => (
                  <div className="mk" key={m.n}>
                    <div className="pimg"><img src={timg(cur, m.img)} alt="" loading="lazy" /></div>
                    <div className="bd">
                      <div className="nm text-sm2">{m.n}</div>
                      <div className="ft"><span className="pr text-sm2">{money(m.p)}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

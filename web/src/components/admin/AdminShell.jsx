"use client";
/* Production Admin Portal Shell: mandatory server-verified JWT guard, dynamic live branding & session controls. */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import {
  authAPI,
  getMerchantSession,
  getSuperSession,
  platformAPI,
  setMerchantSession,
  setSuperSession,
} from "@/lib/api";

function getInitials(name = "") {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AdminShell({ app, nav, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const active = pathname.split("/")[2] || nav[0]?.id || "";
  const isSuper = app.slug === "super-admin";
  const scope = isSuper ? "super" : "merchant";
  const loginPath = isSuper ? "/super-admin-login" : "/merchant-login";

  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [authState, setAuthState] = useState("checking"); // 'checking' | 'authorized' | 'unauthorized'
  const [liveUser, setLiveUser] = useState(null);
  const [liveStore, setLiveStore] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    const verify = async () => {
      const localSess = isSuper ? getSuperSession() : getMerchantSession();
      if (!localSess?.token) {
        if (!cancelled) {
          setAuthState("unauthorized");
          router.replace(loginPath);
        }
        return;
      }

      try {
        const meRes = await authAPI.getMe(scope, isSuper ? "marketplace" : localSess.tenantId);
        const meUser = meRes.user || meRes.data || localSess.user;
        const role = meUser?.role;
        if (isSuper && role !== "admin") {
          throw new Error("Super Admin role required");
        }
        if (!isSuper && !["merchant", "admin"].includes(role)) {
          throw new Error("Merchant access required");
        }

        let storeData = null;
        if (!isSuper) {
          const storeRes = await platformAPI.getMyStore().catch(() => null);
          storeData = storeRes?.data || null;
        }

        if (!cancelled) {
          setLiveUser(meUser);
          setLiveStore(storeData);
          setAuthState("authorized");
        }
      } catch {
        if (isSuper) setSuperSession(null);
        else setMerchantSession(null);
        if (!cancelled) {
          setAuthState("unauthorized");
          router.replace(loginPath);
        }
      }
    };
    verify();
    return () => {
      cancelled = true;
    };
  }, [isSuper, scope, loginPath, router]);

  useEffect(() => {
    const n = navRef.current;
    const on = n?.querySelector(".on");
    if (on && (on.offsetTop < n.scrollTop || on.offsetTop > n.scrollTop + n.clientHeight - 40)) {
      n.scrollTop = on.offsetTop - 120;
    }
  }, [active, authState]);

  const handleSignOut = async () => {
    await authAPI.logout(scope);
    if (isSuper) setSuperSession(null);
    else setMerchantSession(null);
    router.replace(loginPath);
  };

  if (authState !== "authorized") {
    return (
      <div className="min-h-screen grid place-items-center p-6" style={{ background: "var(--bg)" }}>
        <div className="card max-w-[420px] w-full">
          <div className="card-b p-8 text-center space-y-4">
            <span className="sq lg mx-auto" style={{ background: "var(--pri)", color: "#fff" }}>
              <Icon name="shield" size={20} />
            </span>
            <h2 className="text-[20px] font-bold">
              {authState === "checking" ? "Verifying Secure Session…" : "Authentication Required"}
            </h2>
            <p className="text-sm2 text-ink-3">
              {authState === "checking"
                ? "Validating your encrypted credentials against the tenant server."
                : `Redirecting to ${isSuper ? "Platform Super Admin" : "Merchant Admin"} login.`}
            </p>
            {authState === "unauthorized" && (
              <Link href={loginPath} className="btn primary w-full justify-center">
                Go to Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  const tenant = liveStore?.tenant;
  const tenantId = tenant?.tenantId || getMerchantSession()?.tenantId;
  const displayBrand = isSuper ? "Sapience Cloud" : tenant?.name || getMerchantSession()?.name || "Restaurant Admin";
  const displaySub = isSuper
    ? "Control Plane · Control Center"
    : `${tenantId || ""} · ${String(tenant?.plan || "growth").toUpperCase()}`;

  const query = q.trim().toLowerCase();
  let group = null;
  const items = [];
  nav.forEach((s) => {
    if (query) {
      if (!s.label.toLowerCase().includes(query)) return;
    } else if (s.group !== group) {
      group = s.group;
      items.push(<div key={`g-${group}`} className="sb-group">{group}</div>);
    }
    items.push(
      <Link
        key={s.id}
        href={`${app.base}/${s.id}`}
        className={`sb-item ${s.id === active ? "on" : ""}`}
        title={s.label}
        onClick={() => setOpen(false)}
      >
        <Icon name={s.icon} size={18} />
        <span className="lbl trunc">{s.label}</span>
      </Link>
    );
  });

  const userName = liveUser?.name || (isSuper ? "Super Admin" : "Merchant Owner");
  const userRole = liveUser?.email || (isSuper ? "admin" : "merchant");

  return (
    <div className={`shell ${app.theme || ""} ${open ? "sb-open" : ""}`}>
      <aside className="sb">
        <div className="sb-brand">
          <span className="logo" style={{ background: isSuper ? "#B8860B" : "linear-gradient(135deg,#8A370F,#C2501A)" }}>
            {displayBrand[0]?.toUpperCase() || "S"}
          </span>
          <div className="tx min-w-0">
            <div className="n truncate">{displayBrand}</div>
            <div className="s truncate">{displaySub}</div>
          </div>
        </div>

        <div className="sb-ctx">
          <span className="sq n">
            <Icon name={isSuper ? "globe" : "store"} size={18} />
          </span>
          <div className="f1 flex-1 min-w-0 tx">
            <div className="xs text-xs2 m text-ink-3">{isSuper ? "Scope" : "Database"}</div>
            <div className="sm text-sm2 b font-b truncate">
              {isSuper ? "Control Plane · All Tenants" : tenant?.dbName || `sapience_tenant_${tenantId}`}
            </div>
          </div>
        </div>

        <div className="sb-find">
          <div className="inp-ic sb-q">
            <Icon name="search" size={17} />
            <input
              className="inp"
              placeholder="Filter modules…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Filter modules"
            />
          </div>
        </div>

        <nav className="sb-nav" ref={navRef}>{items}</nav>

        <div className="sb-foot">
          <span className="av" style={{ background: isSuper ? "#B8860B" : "#2E8B57" }}>
            {getInitials(userName)}
          </span>
          <div className="f1 flex-1 min-w-0 tx">
            <div className="sm text-sm2 b font-b truncate">{userName}</div>
            <div className="xs text-xs2 m text-ink-3 truncate">{userRole}</div>
          </div>
          <button type="button" onClick={handleSignOut} title="Sign out" aria-label="Sign out" className="btn sm icon">
            <Icon name="logout" size={16} />
          </button>
        </div>
      </aside>

      <div className="sb-scrim" onClick={() => setOpen(false)} />

      <div className="main">
        <header className="topbar">
          <button type="button" className="ibtn burger" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            <Icon name="burger" size={20} />
          </button>

          <div className="flex items-center gap-2 flex-wrap">
            {isSuper ? (
              <>
                <span className="badge ok">CONTROL PLANE</span>
                <Link href="/launch" className="btn sm">Launch Tenant</Link>
              </>
            ) : (
              <>
                {tenantId && (
                  <Link href={`/site/${tenantId}/homepage`} target="_blank" className="btn sm primary">
                    <Icon name="globe" size={14} /> Storefront
                  </Link>
                )}
                <Link href="/pos/pos-order-builder" className="btn sm">
                  <Icon name="monitor" size={14} /> POS
                </Link>
                <Link href="/kds/kds-station-queue" className="btn sm">
                  <Icon name="flame" size={14} /> KDS
                </Link>
              </>
            )}
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link
              href={isSuper ? "/super-admin/audit-logs" : "/merchant-admin/security-audit"}
              className="btn sm"
              title="Security & 2FA"
            >
              <Icon name="shield" size={15} />
              <span className="hide-m">Security</span>
            </Link>
            <button type="button" className="btn sm" onClick={handleSignOut}>
              <Icon name="logout" size={15} />
              <span className="hide-m">Sign out</span>
            </button>
          </div>
        </header>

        <main className="content" id="view">
          <div className="inner">{children}</div>
        </main>
      </div>
    </div>
  );
}

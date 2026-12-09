import { NextResponse } from "next/server";

const PLATFORM_PREFIXES = [
  "/site",
  "/storefront",
  "/super-admin",
  "/merchant-admin",
  "/support-partner",
  "/onboarding",
  "/marketing",
  "/launch",
  "/merchant-login",
  "/super-admin-login",
  "/pos",
  "/kds",
  "/customer-app",
  "/merchant-app",
  "/waiter-app",
  "/rider-app",
  "/api",
  "/_next",
  "/img",
];

const RESERVED_SUBDOMAINS = new Set(["www", "app", "admin", "api"]);

const IPV4_RE = /^\d{1,3}(\.\d{1,3}){3}$/;

function extractSubdomain(hostname) {
  const host = (hostname || "").toLowerCase().replace(/:\d+$/, "").replace(/^\[|\]$/g, "");
  if (
    !host ||
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    IPV4_RE.test(host) ||
    (host.includes(":") && /^[0-9a-f:]+$/.test(host))
  ) {
    return { kind: "root" };
  }

  const platformDomain = (process.env.NEXT_PUBLIC_PLATFORM_DOMAIN || "sapienceresto.local").toLowerCase();

  if (host === "admin.localhost" || host === `admin.${platformDomain}`) {
    return { kind: "admin" };
  }

  if (host === platformDomain || host === `www.${platformDomain}` || host === `app.${platformDomain}`) {
    return { kind: "root" };
  }

  if (host.endsWith(".localhost")) {
    const sub = host.slice(0, -".localhost".length);
    if (sub && !RESERVED_SUBDOMAINS.has(sub)) return { kind: "tenant", tenant: sub };
    return { kind: "root" };
  }

  if (host.endsWith(`.${platformDomain}`)) {
    const sub = host.slice(0, -(`.${platformDomain}`).length);
    if (sub && !RESERVED_SUBDOMAINS.has(sub)) return { kind: "tenant", tenant: sub };
    return { kind: "root" };
  }

  // External custom domain
  return { kind: "domain", domain: host };
}

const PROTOTYPE_REDIRECT_PREFIXES = [
  "/customer-app",
  "/merchant-app",
  "/waiter-app",
  "/rider-app",
  "/support-partner",
  "/marketing",
];

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const hostHeader = request.headers.get("host") || "";
  const resolved = extractSubdomain(hostHeader);

  if (resolved.kind === "root") {
    if (pathname === "/onboarding" || pathname.startsWith("/onboarding/")) {
      return NextResponse.redirect(new URL(`/launch${search}`, request.url));
    }
    if (PROTOTYPE_REDIRECT_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  if (resolved.kind === "admin") {
    if (pathname === "/") {
      return NextResponse.rewrite(new URL(`/super-admin/global-dashboard${search}`, request.url));
    }
    return NextResponse.next();
  }

  if (resolved.kind === "tenant" || resolved.kind === "domain") {
    const isPlatformPath = PLATFORM_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );
    if (isPlatformPath) {
      return NextResponse.next();
    }

    const tenantSegment = resolved.kind === "tenant" ? resolved.tenant : `__domain__${resolved.domain}`;
    const targetPage = pathname === "/" ? "homepage" : pathname.replace(/^\/+/, "");
    const rewriteUrl = new URL(`/site/${tenantSegment}/${targetPage}${search}`, request.url);

    const requestHeaders = new Headers(request.headers);
    if (resolved.kind === "tenant") requestHeaders.set("x-tenant-id", resolved.tenant);
    requestHeaders.set("x-tenant-host", hostHeader);

    return NextResponse.rewrite(rewriteUrl, { request: { headers: requestHeaders } });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|img|favicon\\.ico).*)"],
};

import { Suspense } from "react";
import Link from "next/link";
import Frame from "@/components/storefront/Frame";
import { getPage } from "@/components/storefront/pages";
import { StorefrontCartProvider } from "@/components/storefront/StorefrontCartContext";
import LiveCheckoutFlow from "@/components/storefront/LiveCheckoutFlow";
import LiveCustomerAuth from "@/components/storefront/LiveCustomerAuth";
import LiveBookTable from "@/components/storefront/LiveBookTable";
import LiveCateringForm from "@/components/storefront/LiveCateringForm";
import LiveCustomerAccount from "@/components/storefront/LiveCustomerAccount";
import LiveModifierPage from "@/components/storefront/LiveModifierPage";
import LiveRewardsAndReferrals from "@/components/storefront/LiveRewardsAndReferrals";
import LiveMenuAndSearch from "@/components/storefront/LiveMenuAndSearch";
import LiveContactAndSupport from "@/components/storefront/LiveContactAndSupport";
import { buildLiveTheme } from "@/lib/tenant-theme";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5050/api";

async function fetchStorefrontData(tenantParam) {
  const decoded = decodeURIComponent(tenantParam || "");
  const isDomainLookup = decoded.startsWith("__domain__");
  const identifier = isDomainLookup ? decoded.replace(/^__domain__/, "") : decoded;
  const url = `${API_BASE}/platform/storefront/${encodeURIComponent(identifier)}${isDomainLookup ? "?by=domain" : ""}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json?.data) {
      return { error: json?.message || "Restaurant storefront not found", status: res.status };
    }
    return { data: json.data };
  } catch {
    return { error: "Unable to reach Sapience API server (port 5050). Make sure the SaaS backend is running.", status: 503 };
  }
}

async function LiveStorefrontContent({ params }) {
  const { tenant: tenantParam, page } = await params;
  const result = await fetchStorefrontData(tenantParam);

  if (result.error || !result.data) {
    return (
      <div className="min-h-screen grid place-items-center p-6" style={{ background: "var(--bg)" }}>
        <div className="card max-w-[520px] w-full">
          <div className="card-b text-center py-10 px-6">
            <h1 className="text-[24px] font-bold">Storefront Unavailable</h1>
            <p className="mut mt-2">{result.error}</p>
            <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
              <Link href="/launch" className="btn primary">Launch a Restaurant</Link>
              <Link href="/" className="btn">Back to Platform Hub</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { tenant, restaurant, categories, items } = result.data;
  const t = buildLiveTheme(tenant, restaurant, categories, items);
  const pageId = page || "homepage";
  const p = getPage(pageId) || getPage("homepage");
  const isLiveCheckoutPage = ["cart", "checkout", "payment-selection", "order-confirmation"].includes(pageId);
  const isLiveAuthPage = ["sign-in", "sign-up", "otp-verification"].includes(pageId);
  const isLiveBookingPage = ["book-a-table", "reservation-confirmed"].includes(pageId);
  const isLiveCateringPage = ["catering", "quote-requested"].includes(pageId);
  const isLiveAccountPage = ["live-order-tracking", "order-history", "order-details", "profile-addresses", "reorder", "favorites"].includes(pageId);
  const isLiveModifierPage = ["item-details", "modifier-selection"].includes(pageId);
  const isLiveMenuPage = ["menu", "menu-landing", "category-listing", "search-results", "dine-in-qr-session"].includes(pageId);
  const isLiveContactPage = ["contact-us", "help-feedback"].includes(pageId);
  const isLiveRewardsPage = pageId === "rewards-wallet";
  const C = p?.C;

  return (
    <StorefrontCartProvider
      tenantId={tenant.tenantId}
      restaurantId={String(restaurant._id)}
      restaurantName={tenant.name}
    >
      <Frame t={t} page={pageId}>
        {isLiveCheckoutPage ? (
          <LiveCheckoutFlow t={t} page={pageId} />
        ) : isLiveAuthPage ? (
          <LiveCustomerAuth t={t} page={pageId} />
        ) : isLiveBookingPage ? (
          <LiveBookTable t={t} page={pageId} />
        ) : isLiveCateringPage ? (
          <LiveCateringForm t={t} page={pageId} />
        ) : isLiveAccountPage ? (
          <LiveCustomerAccount t={t} page={pageId} />
        ) : isLiveMenuPage ? (
          <LiveMenuAndSearch t={t} page={pageId} />
        ) : isLiveContactPage ? (
          <LiveContactAndSupport t={t} />
        ) : isLiveModifierPage ? (
          <LiveModifierPage t={t} />
        ) : isLiveRewardsPage ? (
          <LiveRewardsAndReferrals t={t} />
        ) : C ? (
          <C t={t} />
        ) : (
          <section className="sf-page">
            <div className="sf-in">
              <div className="card">
                <div className="card-b">Page not found in theme.</div>
              </div>
            </div>
          </section>
        )}
      </Frame>
    </StorefrontCartProvider>
  );
}

export default function LiveTenantPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen grid place-items-center p-8 text-center">
          <div>
            <div className="text-[18px] font-bold">Loading restaurant storefront…</div>
            <div className="text-sm2 mut mt-1">Resolving tenant branding and live menu</div>
          </div>
        </div>
      }
    >
      <LiveStorefrontContent params={params} />
    </Suspense>
  );
}

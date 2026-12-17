import { Suspense } from "react";
import { ToastProvider } from "@/components/ui/interactive";
import ThemePreviewBar from "@/components/storefront/ThemePreviewBar";
import { StorefrontThemeProvider } from "@/components/storefront/StorefrontCartContext";

export const metadata = { title: "Theme Preview · Sapience RestaurantCloud" };

export default function StorefrontLayout({ children }) {
  return (
    <ToastProvider>
      <Suspense fallback={<div style={{ height: 42, background: "#0f172a" }} />}>
        <ThemePreviewBar />
      </Suspense>
      <StorefrontThemeProvider>
        <div className="vp-page">{children}</div>
      </StorefrontThemeProvider>
    </ToastProvider>
  );
}

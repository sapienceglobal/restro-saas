"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ThemePreviewBar() {
  const pathname = usePathname() || "";
  const match = pathname.match(/^\/storefront\/([^/]+)/);
  const themeId = match?.[1] || "";
  const launchHref = themeId ? `/launch?theme=${encodeURIComponent(themeId)}` : "/launch";

  return (
    <div
      style={{
        background: "#0f172a",
        color: "#fff",
        padding: "8px 16px",
        fontSize: "13px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        flexWrap: "wrap",
      }}
    >
      <span>
        <b>Theme Catalog Preview{themeId ? ` · ${themeId}` : ""}</b> — Sample preview. Launch your live restaurant to customize &amp; accept real orders.
      </span>
      <span style={{ display: "flex", gap: "8px" }}>
        <Link href={launchHref} className="btn sm primary">
          Use This Theme
        </Link>
        <Link href="/" className="btn sm" style={{ background: "rgba(255,255,255,0.14)", color: "#fff", border: "none" }}>
          All Themes
        </Link>
      </span>
    </div>
  );
}

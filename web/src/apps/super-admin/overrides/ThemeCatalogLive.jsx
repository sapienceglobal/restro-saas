"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { THEMES, timg } from "@/lib/themes";
import { getSuperSession, platformAPI } from "@/lib/api";

export default function ThemeCatalogLive() {
  const [counts, setCounts] = useState({});

  useEffect(() => {
    if (!getSuperSession()) return;
    platformAPI
      .superOverview()
      .then((res) => setCounts(res.data?.themeCounts || {}))
      .catch(() => {});
  }, []);

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Theme Catalog ({THEMES.length} Templates)</h1>
          <div className="sub">Live tenant adoption across all Sapience RestaurantCloud storefront themes</div>
        </div>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(230px,1fr))" }}>
        {THEMES.map((t) => (
          <div key={t.id} className="card overflow-hidden">
            <div className="pimg" style={{ height: 120 }}>
              <img src={timg(t, "hero")} alt={t.name} loading="lazy" />
            </div>
            <div className="card-b">
              <div className="flex items-center justify-between gap-2">
                <b>{t.name}</b>
                <span className={`badge ${counts[t.id] ? "ok" : ""}`}>{counts[t.id] || 0} live</span>
              </div>
              <div className="text-xs2 text-ink-3 mt-1">{t.cuisine} · <code>{t.id}</code></div>
              <div className="mt-3">
                <Link href={`/storefront/${t.id}/homepage`} target="_blank" className="btn sm w-full justify-center">
                  Preview Template
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

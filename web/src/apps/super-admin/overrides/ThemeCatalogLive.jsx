"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { getThemeCategory, getThemeFontLabel, isDarkTheme, THEMES } from "@/lib/themes";
import { getSuperSession, platformAPI } from "@/lib/api";

const FILTERS = [
  ["all", `All ${THEMES.length}`],
  ["casual", "Casual"],
  ["fine", "Fine Dining"],
  ["quick", "Quick Service"],
  ["cafe", "Café"],
  ["grill", "Bar & Grill"],
  ["dark", "Dark UI"],
];

export default function ThemeCatalogLive() {
  const [counts, setCounts] = useState({});
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!getSuperSession()) return;
    platformAPI
      .superOverview()
      .then((res) => setCounts(res.data?.themeCounts || {}))
      .catch(() => {});
  }, []);

  const visibleThemes = useMemo(() => {
    return THEMES.filter((t) => {
      if (filter === "dark") return isDarkTheme(t);
      if (filter !== "all") return getThemeCategory(t) === filter;
      return true;
    });
  }, [filter]);

  return (
    <>
      <div className="ph-head">
        <div className="flex-1 min-w-0">
          <h1>Theme Catalog ({THEMES.length} Templates)</h1>
          <div className="sub">Live tenant adoption &amp; desktop/mobile previews across Sapience RestaurantCloud themes</div>
        </div>
        <Link href="/launch" className="btn primary">
          <Icon name="sparkle" size={16} /> Provision with Theme
        </Link>
      </div>

      <div className="tg-bar">
        <div className="chips">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`chip ${filter === key ? "on" : ""}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="text-sm2 text-ink-3">{visibleThemes.length} themes shown</span>
      </div>

      <div className="tc-grid">
        {visibleThemes.map((t, idx) => (
          <div key={t.id} className="tc-card">
            <div className="tc-shot">
              <div className="tc-bar">
                <i /><i /><i />
                <span>{t.id}.sapienceresto.com</span>
              </div>
              <div className="tc-desk">
                <img src={`/img/catalog/${t.id}-d.jpg`} alt={`${t.name} desktop preview`} loading="lazy" />
              </div>
              <div className="tc-phone">
                <img src={`/img/catalog/${t.id}-m.jpg`} alt={`${t.name} mobile preview`} loading="lazy" />
              </div>
              <span className="tc-num">{String(idx + 1).padStart(2, "0")}</span>
              {isDarkTheme(t) && <span className="tc-new">Dark UI</span>}
              <div className="tc-hover">
                <Link href={`/storefront/${t.id}/homepage`} target="_blank" className="btn primary sm">
                  <Icon name="eye" size={15} /> Preview Template
                </Link>
              </div>
            </div>

            <div className="tc-b">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="tc-name trunc">{t.name}</div>
                  <div className="text-xs2 text-ink-3 trunc">{t.cuisine} · <code>{t.id}</code></div>
                </div>
                <span className={`badge ${counts[t.id] ? "ok" : ""}`}>{counts[t.id] || 0} live</span>
              </div>

              <div className="tc-meta">
                <div className="tc-sw">
                  {[t.c.pri, t.c.acc, t.c.dark, t.c.bg].map((hex, k) => (
                    <i key={`${hex}-${k}`} style={{ background: hex }} />
                  ))}
                </div>
                <div className="tc-font">
                  <b style={{ fontFamily: t.fd, fontWeight: t.fdw || 600 }}>Aa</b>
                  <span className="text-xs2 text-ink-3 trunc">{getThemeFontLabel(t)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-auto pt-2">
                <Link href={`/storefront/${t.id}/homepage`} target="_blank" className="btn sm flex-1 justify-center">
                  Preview
                </Link>
                <Link href={`/launch?theme=${encodeURIComponent(t.id)}`} target="_blank" className="btn sm primary flex-1 justify-center">
                  Use Theme
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

"use client";
/* Design review toolbar: switch theme or page and preview desktop / tablet / phone widths. */
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { THEMES } from "@/lib/themes";
import { PAGES } from "./pages";
import { pageHref } from "./Go";

const VIEWPORTS = [["desktop", "monitor"], ["tablet", "tablet"], ["mobile", "phone"]];

export default function DevBar() {
  const { theme, page } = useParams();
  const router = useRouter();
  const [vp, setVp] = useState("desktop");
  const [hidden, setHidden] = useState(false);
  const i = Math.max(0, PAGES.findIndex((p) => p.id === page));
  const go = (th, pg) => router.push(pageHref(th, pg));

  useEffect(() => { document.body.dataset.viewport = vp; }, [vp]);
  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") go(theme, PAGES[(i + 1) % PAGES.length].id);
      if (e.key === "ArrowLeft") go(theme, PAGES[(i - 1 + PAGES.length) % PAGES.length].id);
      if (e.key.toLowerCase() === "d") setHidden((h) => !h);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!theme) return null;
  if (hidden) return <button type="button" className="dtb-show" onClick={() => setHidden(false)}><Icon name="sliders" size={16} />Design tools</button>;
  return (
    <div className="dtb" role="toolbar" aria-label="Design tools">
      <Link className="db" href="/" title="All apps"><Icon name="grid" size={16} />Hub</Link>
      <span className="sep" />
      <label className="db" style={{ paddingRight: 4 }}>
        <Icon name="palette" size={16} />
        <select className="dsel" aria-label="Restaurant theme" value={theme} onChange={(e) => go(e.target.value, page)}>
          {THEMES.map((t, n) => <option key={t.id} value={t.id}>{n + 1}. {t.name}</option>)}
        </select>
      </label>
      <label className="db" style={{ paddingRight: 4 }}>
        <Icon name="list" size={16} />
        <select className="dsel" aria-label="Page" value={page} onChange={(e) => go(theme, e.target.value)}>
          {PAGES.map((p, n) => <option key={p.id} value={p.id}>{String(n + 1).padStart(2, "0")}. {p.label}</option>)}
        </select>
      </label>
      <span className="sep" />
      <button type="button" className="db" aria-label="Previous page" onClick={() => go(theme, PAGES[(i - 1 + PAGES.length) % PAGES.length].id)}><Icon name="chevL" size={16} /></button>
      <span className="dname"><small>{String(i + 1).padStart(2, "0")}/{PAGES.length}</small>{PAGES[i].label}</span>
      <button type="button" className="db" aria-label="Next page" onClick={() => go(theme, PAGES[(i + 1) % PAGES.length].id)}><Icon name="chevR" size={16} /></button>
      <span className="sep" />
      <div className="seg">
        {VIEWPORTS.map(([v, ic]) => <button type="button" key={v} title={v} aria-label={`${v} preview`} className={vp === v ? "on" : ""} onClick={() => setVp(v)}><Icon name={ic} size={15} /></button>)}
      </div>
      <button type="button" className="db" title="Hide toolbar (press D)" aria-label="Hide toolbar" onClick={() => setHidden(true)}><Icon name="x" size={15} /></button>
    </div>
  );
}

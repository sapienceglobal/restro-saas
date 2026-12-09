"use client";
/* Design review toolbar for screen-based apps: screen picker, previous/next, preview state and viewport. */
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { STATES, useDesignState } from "./DesignState";

const VIEWPORTS = [["desktop", "monitor"], ["tablet", "tablet"], ["mobile", "phone"]];

export default function DesignBar({ base, nav, kind = "sidebar" }) {
  const viewports = kind !== "phone";
  const pathname = usePathname();
  const router = useRouter();
  const { state, setState } = useDesignState();
  const [vp, setVp] = useState("desktop");
  const [hidden, setHidden] = useState(false);
  const id = pathname.split("/")[2] || nav[0].id;
  const i = Math.max(0, nav.findIndex((s) => s.id === id));
  const go = (n) => { setState("Default"); router.push(`${base}/${nav[(n + nav.length) % nav.length].id}`); };

  useEffect(() => { document.body.dataset.viewport = vp; document.body.dataset.kind = kind; }, [vp, kind]);
  const overview = id === "overview";
  useEffect(() => {
    const onKey = (e) => {
      if (/input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === "]") go(i + 1);
      if (e.key === "[") go(i - 1);
      if (e.key.toLowerCase() === "d" && !e.ctrlKey && !e.metaKey) setHidden((h) => !h);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (hidden) return <button type="button" className="dtb-show" onClick={() => setHidden(false)}><Icon name="sliders" size={16} />Design tools</button>;
  return (
    <div className="dtb" role="toolbar" aria-label="Design tools">
      <Link className="db" href="/" title="All apps"><Icon name="grid" size={16} />Hub</Link>
      <label className="db" style={{ paddingRight: 4 }}>
        <Icon name="list" size={16} />
        <select className="dsel" aria-label="Screen" value={id} onChange={(e) => { setState("Default"); router.push(`${base}/${e.target.value}`); }}>
          {nav.map((s, n) => <option key={s.id} value={s.id}>{String(n + 1).padStart(2, "0")}. {s.group ? `${s.group} · ` : ""}{s.label}</option>)}
        </select>
      </label>
      <span className="sep" />
      <button type="button" className="db" aria-label="Previous screen" onClick={() => go(i - 1)}><Icon name="chevL" size={16} /></button>
      <span className="dname"><small>{String(i + 1).padStart(2, "0")}/{String(nav.length).padStart(2, "0")}</small>{nav[i].label}</span>
      <button type="button" className="db" aria-label="Next screen" onClick={() => go(i + 1)}><Icon name="chevR" size={16} /></button>
      <span className="sep" />
      <div className="seg">{STATES.map((s) => <button type="button" key={s} className={state === s ? "on" : ""} onClick={() => setState(s)}>{s}</button>)}</div>
      {viewports && (
        <>
          <span className="sep" />
          <div className="seg">{VIEWPORTS.map(([v, ic]) => <button type="button" key={v} title={v} aria-label={`${v} preview`} className={vp === v ? "on" : ""} onClick={() => setVp(v)}><Icon name={ic} size={15} /></button>)}</div>
        </>
      )}
      {kind === "phone" && (
        <>
          <span className="sep" />
          <Link className={`db ${overview ? "on" : ""}`} href={overview ? `${base}/${nav[0].id}` : `${base}/overview`}><Icon name="grid" size={16} />All screens</Link>
        </>
      )}
      <button type="button" className="db" title="Hide toolbar (press D)" aria-label="Hide toolbar" onClick={() => setHidden(true)}><Icon name="x" size={15} /></button>
    </div>
  );
}

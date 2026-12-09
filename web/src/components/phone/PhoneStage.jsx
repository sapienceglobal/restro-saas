"use client";
/* Phone app stage: screen list (left), device frame (centre), screen info + preview state + specs (right). */
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { STATES, useDesignState } from "@/components/design/DesignState";

const STATE_ICON = { Default: "eye", Loading: "refresh", Empty: "box", Error: "alert", Offline: "wifiOff", Denied: "lock" };
const SPECS = [["Frame", "390 × 844 (iOS) · 360 × 800 (Android)"], ["Touch targets", "≥ 44 × 44 pt"], ["Type", "Inter 13–28 / 1.5"], ["Platform", "React Native"]];

export default function PhoneStage({ app, nav, children }) {
  const pathname = usePathname();
  const { state, setState } = useDesignState();
  const id = pathname.split("/")[2] || nav[0].id;
  const i = Math.max(0, nav.findIndex((s) => s.id === id));
  const sc = nav[i];

  let group = null;
  const list = [];
  nav.forEach((s, n) => {
    if (s.group && s.group !== group) { group = s.group; list.push(<div key={`g-${group}`} className="sb-group" style={{ paddingLeft: 10 }}>{group}</div>); }
    list.push(
      <Link key={s.id} href={`${app.base}/${s.id}`} className={s.id === id ? "on" : ""} onClick={() => setState("Default")}>
        <span className="n">{String(n + 1).padStart(2, "0")}</span>{s.label}
      </Link>
    );
  });

  return (
    <div className="stage">
      <div className="side">
        <div className="card">
          <div className="card-b" style={{ padding: 12 }}>
            <div className="flex items-center gap-2.5 mb-2">
              {app.logo}
              <div><div className="font-b">{app.brand}</div><div className="text-xs2 text-ink-3">{app.brandSub}</div></div>
            </div>
            <div className="side-list">{list}</div>
          </div>
        </div>
      </div>

      <div className="phone">
        <div className="isl" />
        <div className={`scr ${app.theme}`}>{children}</div>
      </div>

      <div className="side info">
        <div className="card">
          <div className="card-b">
            <div className="text-xs2 text-ink-3 uppercase tracking-[.06em] font-semibold">Screen {String(i + 1).padStart(2, "0")} of {nav.length}</div>
            <h3 className="mt-1" style={{ fontSize: 18 }}>{sc.label}</h3>
            <p className="text-sm2 text-ink-2 mt-2">{sc.note || "Tap highlighted controls inside the device to move between connected screens."}</p>
            <div className="dvd" />
            <div className="text-xs2 text-ink-3 uppercase tracking-[.06em] font-semibold mb-2">Preview state</div>
            <div className="flex flex-col gap-1.5">
              {STATES.map((x) => (
                <button type="button" key={x} className={`btn sm ${state === x ? "soft" : "ghost"}`} style={{ justifyContent: "flex-start" }} onClick={() => setState(x)}>
                  <Icon name={STATE_ICON[x]} size={15} />{x}
                </button>
              ))}
            </div>
            <div className="dvd" />
            <div className="text-xs2 text-ink-3 uppercase tracking-[.06em] font-semibold mb-2">Specs</div>
            <dl className="kv">{SPECS.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </div>
      </div>
    </div>
  );
}

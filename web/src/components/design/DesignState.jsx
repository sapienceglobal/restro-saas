"use client";
/* Design review: preview any screen in Default / Loading / Empty / Error / Offline / Denied state. */
import { createContext, useContext, useState } from "react";
import Icon from "@/components/ui/Icon";

export const STATES = ["Default", "Loading", "Empty", "Error", "Offline", "Denied"];
const Ctx = createContext({ state: "Default", setState: () => {} });
export const useDesignState = () => useContext(Ctx);

export function DesignStateProvider({ children }) {
  const [state, setState] = useState("Default");
  return <Ctx.Provider value={{ state, setState }}>{children}</Ctx.Provider>;
}

const Sk = ({ w, h, style }) => <div className="sk" style={{ width: w, height: h, ...style }} />;
const Btn = ({ kind = "", icon, children, onClick }) => (
  <button type="button" className={`btn ${kind}`} onClick={onClick}>{icon && <Icon name={icon} size={17} />}<span>{children}</span></button>
);
const Empty = ({ icon, title, tone = "", children, text }) => (
  <div className={`empty ${tone}`}><div className="eic"><Icon name={icon} size={28} /></div><h3>{title}</h3><p>{text}</p>{children}</div>
);
const NOTE = { Loading: "data is loading", Empty: "there is no data yet", Error: "the server fails", Denied: "the user lacks permission" };

/** Phone status bar (9:41, signal, wifi, battery). */
const StatusBar = () => (
  <div className="ps-sb"><span>9:41</span><span className="r"><Icon name="signal" size={16} /><Icon name="wifi" size={16} /><Icon name="battery" size={22} /></span></div>
);

/** Wraps a screen; shows the selected preview state instead of the real content.
    `kind="phone"` renders the state inside a phone screen (status bar + header). */
export function StateGate({ label, id, kind, backHref, children }) {
  const { state, setState } = useDesignState();
  if (state === "Default") return children;
  if (kind === "phone") return <PhoneState label={label} id={id} backHref={backHref} state={state} setState={setState}>{children}</PhoneState>;
  if (state === "Offline")
    return (
      <>
        <div className="offline-bar"><Icon name="wifiOff" size={18} /><span className="flex-1 min-w-0">You’re offline — showing cached data from 9:32 AM. Changes will sync automatically when the connection returns.</span><span className="badge nd">3 queued</span></div>
        {children}
      </>
    );
  let body;
  if (state === "Loading")
    body = (
      <div className="flex flex-col gap-4">
        <Sk w="240px" h={28} /><Sk w="380px" h={14} />
        <div className="kpis mt-2">{[1, 2, 3, 4].map((k) => <div key={k} className="card p-4 flex flex-col gap-2.5"><Sk w="50%" h={12} /><Sk w="70%" h={26} /><Sk w="40%" h={12} /></div>)}</div>
        <div className="card p-5 flex flex-col gap-3"><Sk w="30%" h={16} /><Sk w="100%" h={180} style={{ borderRadius: 12 }} /></div>
        <div className="card p-5 flex flex-col gap-3">{[1, 2, 3, 4, 5].map((k) => <div key={k} className="flex items-center gap-4"><Sk w="36px" h={36} style={{ borderRadius: "50%", flex: "none" }} /><Sk w="100%" h={14} /><Sk w="90px" h={14} style={{ flex: "none" }} /></div>)}</div>
      </div>
    );
  else if (state === "Empty")
    body = <Empty icon="box" title={`Nothing in ${label} yet`} text="When records are created they’ll appear here. Adjust your filters or create the first one to get started."><div className="flex items-center gap-2 justify-center flex-wrap"><Btn kind="primary" icon="plus">Create new</Btn><Btn kind="ghost">Clear filters</Btn></div></Empty>;
  else if (state === "Error")
    body = <Empty icon="alert" tone="bad" title="We couldn’t load this screen" text="The service took too long to respond. Your data is safe — try again, or contact support with the reference below."><div className="flex items-center gap-2 justify-center flex-wrap"><Btn kind="primary" icon="refresh" onClick={() => setState("Default")}>Retry</Btn><Btn icon="life">Contact support</Btn></div><div className="text-xs2 text-ink-3 mt-4 font-[family-name:var(--mono)]">Ref: REQ-7F3A-91C2 · 504 Gateway Timeout</div></Empty>;
  else
    body = <Empty icon="lock" tone="n" title="You don’t have access" text={<>Your role <b>Shift Manager</b> is missing the permission <span className="font-[family-name:var(--mono)]">{id.replace(/-/g, ".")}.read</span> for this location. Ask an owner or admin to grant access.</>}><div className="flex items-center gap-2 justify-center flex-wrap"><Btn kind="primary" icon="key">Request access</Btn><Btn kind="ghost" icon="arrowL">Go back</Btn></div></Empty>;
  const note = (
    <div className="alert info mb-4" style={{ alignItems: "center" }}>
      <Icon name="eye" size={18} />
      <div className="flex-1 min-w-0"><b style={{ display: "inline" }}>Design preview: {state} state.</b> This shows how the screen looks while {NOTE[state]}.</div>
      <button type="button" className="btn sm primary" onClick={() => setState("Default")}>Show real screen</button>
    </div>
  );
  // Website / device apps: no admin page header, padded container (as in the original designs).
  if (kind === "site") return <div className="site-in" style={{ paddingTop: 40, paddingBottom: 40 }}>{note}<div className="card">{body}</div></div>;
  if (kind === "device") return <div style={{ padding: 40 }}>{note}<div className="card">{body}</div></div>;
  return (
    <>
      {note}
      <div className="ph-head"><div className="flex-1 min-w-0"><h1>{label}</h1></div></div>
      <div className="card">{body}</div>
    </>
  );
}

function PhoneState({ label, id, backHref, state, setState, children }) {
  if (state === "Offline")
    return (
      <div className="relative h-full">
        {children}
        <div className="offline-bar text-sm2" style={{ position: "absolute", top: 50, left: 16, right: 16, zIndex: 30, margin: 0 }}><Icon name="wifiOff" size={16} /><span className="flex-1 min-w-0">Offline · showing saved data</span></div>
      </div>
    );
  let body;
  if (state === "Loading")
    body = (
      <div className="flex flex-col gap-3">
        <Sk w="60%" h={26} /><Sk w="100%" h={150} style={{ borderRadius: 18 }} />
        <div className="flex items-center gap-2.5">{[1, 2, 3].map((k) => <Sk key={k} w="30%" h={34} style={{ borderRadius: 99 }} />)}</div>
        {[1, 2, 3, 4].map((k) => <div key={k} className="flex items-center gap-3"><Sk w="76px" h={76} style={{ borderRadius: 14, flex: "none" }} /><div className="flex flex-col gap-2 flex-1 min-w-0"><Sk w="80%" h={14} /><Sk w="55%" h={12} /><Sk w="30%" h={14} /></div></div>)}
      </div>
    );
  else if (state === "Empty") body = <Empty icon="box" title={`Nothing in ${label} yet`} text="When records are created they’ll appear here. Adjust your filters or create the first one to get started."><div className="flex items-center gap-2 justify-center flex-wrap"><Btn kind="primary" icon="plus">Create new</Btn><Btn kind="ghost">Clear filters</Btn></div></Empty>;
  else if (state === "Error") body = <Empty icon="alert" tone="bad" title="We couldn’t load this screen" text="The service took too long to respond. Your data is safe — try again, or contact support with the reference below."><div className="flex items-center gap-2 justify-center flex-wrap"><Btn kind="primary" icon="refresh" onClick={() => setState("Default")}>Retry</Btn><Btn icon="life">Contact support</Btn></div><div className="text-xs2 text-ink-3 mt-4 font-[family-name:var(--mono)]">Ref: REQ-7F3A-91C2 · 504 Gateway Timeout</div></Empty>;
  else body = <Empty icon="lock" tone="n" title="You don’t have access" text={<>Your role <b>Shift Manager</b> is missing the permission <span className="font-[family-name:var(--mono)]">{id.replace(/-/g, ".")}.read</span> for this location. Ask an owner or admin to grant access.</>}><div className="flex items-center gap-2 justify-center flex-wrap"><Btn kind="primary" icon="key">Request access</Btn><Btn kind="ghost" icon="arrowL">Go back</Btn></div></Empty>;
  return (
    <div className="ps">
      <StatusBar />
      <div className="ps-h">
        {backHref && <a className="hb" href={backHref} aria-label="Back"><Icon name="chevL" size={20} /></a>}
        <h2>{label}</h2>
      </div>
      <div className="ps-b"><div style={{ paddingTop: 40 }}>{body}</div></div>
    </div>
  );
}

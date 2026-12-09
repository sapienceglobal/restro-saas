/* Layouts and pages shared by the phone apps (Customer, Merchant, Waiter, Rider). */
import { notFound, redirect } from "next/navigation";
import { Act } from "@/components/admin/runtime";
import DesignBar from "@/components/design/DesignBar";
import { DesignStateProvider, StateGate } from "@/components/design/DesignState";
import { ToastProvider } from "@/components/ui/interactive";
import PhoneStage from "./PhoneStage";

const navOf = (screens) => screens.map(({ id, label, icon, group, note }) => ({ id, label, icon, group, note }));

/** Providers + design toolbar for the whole app (stage and overview). */
export function PhoneLayout({ app, screens, children }) {
  return (
    <ToastProvider>
      <DesignStateProvider>
        {children}
        <DesignBar base={app.base} nav={navOf(screens)} kind="phone" />
      </DesignStateProvider>
    </ToastProvider>
  );
}

/** Device stage around a single screen. */
export function PhoneStageLayout({ app, screens, children }) {
  return <div className="vp"><PhoneStage app={app} nav={navOf(screens)}>{children}</PhoneStage></div>;
}

export function phoneRoutes(app, screens) {
  const find = (id) => screens.find((s) => s.id === id);
  return {
    generateStaticParams: () => screens.map((s) => ({ screen: s.id })),
    async generateMetadata({ params }) {
      const s = find((await params).screen);
      return s ? { title: s.label } : {};
    },
    async Page({ params }) {
      const s = find((await params).screen);
      if (!s) notFound();
      const i = screens.indexOf(s);
      const C = s.C;
      return <StateGate kind="phone" label={s.label} id={s.id} backHref={`${app.base}/${screens[Math.max(0, i - 1)].id}`}><C /></StateGate>;
    },
    Index() {
      redirect(`${app.base}/${screens[0].id}`);
    },
    /** All screens side by side as mini phones. */
    Overview() {
      return (
        <div className="vp">
          <div className="stage ovw" style={{ flexDirection: "column", alignItems: "center" }}>
            <div className="text-center mb-6">
              <h2 className="text-[22px]">{app.brand} — all {screens.length} screens</h2>
              <p className="text-ink-3 mt-1">Click any screen to open it full size.</p>
            </div>
            <div className="ov-grid">
              {screens.map(({ id, label, C }, n) => (
                <Act key={id} as="div" go={`${app.base}/${id}`} className="mini-w" aria-label={`Open ${label}`}>
                  <div className="mini" style={{ pointerEvents: "none" }} aria-hidden="true"><div className="phone"><div className="isl" /><div className={`scr ${app.theme}`}><C /></div></div></div>
                  <div className="mini-l">{String(n + 1).padStart(2, "0")} · {label}</div>
                </Act>
              ))}
            </div>
          </div>
        </div>
      );
    },
  };
}

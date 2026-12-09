/* Production Layout + routes shared by Merchant Admin and Super Admin portals. */
import { notFound, redirect } from "next/navigation";
import { ToastProvider } from "@/components/ui/interactive";
import AdminShell from "./AdminShell";

const navOf = (screens) =>
  screens
    .filter((s) => !s.hidden)
    .map(({ id, label, icon, group }) => ({ id, label, icon, group }));

export function AdminLayout({ app, screens, children }) {
  const nav = navOf(screens);
  return (
    <ToastProvider>
      <div className="vp">
        <AdminShell app={app} nav={nav}>
          {children}
        </AdminShell>
      </div>
    </ToastProvider>
  );
}

/** Builds static params, metadata and page component for `/<app>/[screen]`. */
export function adminRoutes(app, screens) {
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
      const C = s.C;
      return <C />;
    },
    Index() {
      redirect(`${app.base}/${screens[0].id}`);
    },
  };
}

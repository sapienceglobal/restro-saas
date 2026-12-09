/* Production Layout + routes for POS and Kitchen Display device terminals. */
import { notFound, redirect } from "next/navigation";
import { ToastProvider } from "@/components/ui/interactive";

export function ScreenLayout({ children }) {
  return (
    <ToastProvider>
      <div className="vp">{children}</div>
    </ToastProvider>
  );
}

export function screenRoutes(app, screens) {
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

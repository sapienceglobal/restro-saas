import { ToastProvider } from "@/components/ui/interactive";

export const metadata = { title: "Restaurant Storefront" };

export default function LiveSiteLayout({ children }) {
  return (
    <ToastProvider>
      <div className="vp">{children}</div>
    </ToastProvider>
  );
}

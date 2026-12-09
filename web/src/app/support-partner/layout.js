import { AdminLayout } from "@/components/admin/AdminApp";
import { APP, SCREENS } from "@/apps/support-partner/app";

export const metadata = { title: { default: APP.title, template: `%s · ${APP.title}` } };

export default function Layout({ children }) {
  return <AdminLayout app={APP} screens={SCREENS}>{children}</AdminLayout>;
}
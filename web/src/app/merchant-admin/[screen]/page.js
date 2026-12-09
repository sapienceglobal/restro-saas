import { adminRoutes } from "@/components/admin/AdminApp";
import { APP, SCREENS } from "@/apps/merchant-admin/app";

const routes = adminRoutes(APP, SCREENS);
export const generateStaticParams = routes.generateStaticParams;
export const generateMetadata = routes.generateMetadata;
export default routes.Page;
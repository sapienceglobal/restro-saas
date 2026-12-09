import { screenRoutes } from "@/components/app/ScreenApp";
import { APP, SCREENS } from "@/apps/kds/app";

const routes = screenRoutes(APP, SCREENS);
export const generateStaticParams = routes.generateStaticParams;
export const generateMetadata = routes.generateMetadata;
export default routes.Page;

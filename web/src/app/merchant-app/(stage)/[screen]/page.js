import { phoneRoutes } from "@/components/phone/PhoneApp";
import { APP, SCREENS } from "@/apps/merchant-app/app";

const routes = phoneRoutes(APP, SCREENS);
export const generateStaticParams = routes.generateStaticParams;
export const generateMetadata = routes.generateMetadata;
export default routes.Page;

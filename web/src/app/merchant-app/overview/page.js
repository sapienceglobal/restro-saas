import { phoneRoutes } from "@/components/phone/PhoneApp";
import { APP, SCREENS } from "@/apps/merchant-app/app";

export const metadata = { title: "All screens" };
export default phoneRoutes(APP, SCREENS).Overview;

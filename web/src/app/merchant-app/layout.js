import { PhoneLayout } from "@/components/phone/PhoneApp";
import { APP, SCREENS } from "@/apps/merchant-app/app";

export const metadata = { title: { default: APP.title, template: `%s · ${APP.title}` } };

export default function Layout({ children }) {
  return <PhoneLayout app={APP} screens={SCREENS}>{children}</PhoneLayout>;
}

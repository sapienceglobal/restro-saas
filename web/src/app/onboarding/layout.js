import { ScreenLayout } from "@/components/app/ScreenApp";
import { APP, SCREENS } from "@/apps/onboarding/app";

export const metadata = { title: { default: APP.title, template: `%s · ${APP.title}` } };

export default function Layout({ children }) {
  return <ScreenLayout app={APP} screens={SCREENS}>{children}</ScreenLayout>;
}

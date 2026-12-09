import { PhoneStageLayout } from "@/components/phone/PhoneApp";
import { APP, SCREENS } from "@/apps/merchant-app/app";

export default function StageLayout({ children }) {
  return <PhoneStageLayout app={APP} screens={SCREENS}>{children}</PhoneStageLayout>;
}

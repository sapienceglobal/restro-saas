import { redirect } from "next/navigation";
import { DEFAULT_THEME } from "@/lib/themes";

export default function StorefrontIndex() {
  redirect(`/storefront/${DEFAULT_THEME}/homepage`);
}

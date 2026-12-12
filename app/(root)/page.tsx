import { permanentRedirect } from "next/navigation";
import { DEFAULT_LOCALE } from "@/lib/content";

export default function RootRedirectPage() {
  permanentRedirect(`/${DEFAULT_LOCALE}`);
}

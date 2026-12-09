import { permanentRedirect } from "next/navigation";
import { SITE_URL } from "../lib/site-address.ts";

export default function Home() {
  permanentRedirect(SITE_URL);
}

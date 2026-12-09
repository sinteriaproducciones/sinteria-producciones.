import { redirect } from "next/navigation";
import { SITE_URL } from "../lib/site-address.ts";
export default function Home() { redirect(SITE_URL); }

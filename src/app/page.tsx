import { redirect } from "next/navigation";

// Only redirects (the proxy sends a visitor with no session to /login first), so nothing to prerender.
export const instant = false;

export default function Home() {
  redirect("/today");
}

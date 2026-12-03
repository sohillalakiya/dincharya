import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

// Minimal stub for Task 2.4's e2e tests. Task 2.5 replaces this with the real app shell.
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await requireActor();
  return <>{children}</>;
}

import { redirect } from "next/navigation";

// `settings/layout.tsx` already gates this subtree on `workspace.manage`; this bare index route
// just sends the Super Admin / WS admin on to the one tab this sprint has (Schedule).
export default async function SettingsIndexPage({ params }: { params: Promise<{ ws: string }> }) {
  const { ws } = await params;
  redirect(`/w/${ws}/settings/schedule`);
}

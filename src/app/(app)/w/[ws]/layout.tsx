import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

export default async function WorkspaceLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ ws: string }>;
}) {
  const { ws } = await params;
  const actor = await requireActor();

  try {
    await getWorkspaceBySlug(db, actor, ws);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return <>{children}</>;
}

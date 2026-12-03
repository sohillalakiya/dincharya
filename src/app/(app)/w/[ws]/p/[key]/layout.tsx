import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { getProjectByKey } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this subtree can't be prerendered.
export const instant = false;

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ ws: string; key: string }>;
}) {
  const { ws, key } = await params;
  const actor = await requireActor();

  try {
    await getProjectByKey(db, actor, ws, key);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return <>{children}</>;
}

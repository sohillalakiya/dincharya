import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/server/db";
import { getProjectByKey } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function ProjectPage({ params }: { params: Promise<{ ws: string; key: string }> }) {
  const { ws, key } = await params;
  const actor = await requireActor();

  let project: Awaited<ReturnType<typeof getProjectByKey>>;
  try {
    project = await getProjectByKey(db, actor, ws, key);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <div className="flex flex-col gap-3 p-6">
      <h1 className="text-xl font-semibold">
        {project.name} <span className="font-mono text-base text-muted-foreground">({project.key})</span>
      </h1>
      {project.archivedAt !== null && <p className="text-sm text-muted-foreground">This project is archived.</p>}
      {/* No date/member to pass here, so this links to the board's own route rather than `boardLink` (which requires a date) — the board defaults to today. */}
      <Link href={`/w/${ws}/p/${key}/board`} className="text-sm hover:underline">
        Open board
      </Link>
    </div>
  );
}

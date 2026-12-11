import { notFound } from "next/navigation";
import { assertCan } from "@/server/authz";
import { db } from "@/server/db";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { listTagUsage } from "@/server/services/tags";
import { requireActor } from "@/server/session";
import { RuledSection } from "@/components/register/ruled-section";
import { TagsTable } from "./tags-tab";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function TagsPage({ params }: { params: Promise<{ ws: string }> }) {
  const { ws } = await params;
  const actor = await requireActor();

  let rows: Array<{ id: string; name: string; color: string; itemCount: number }>;
  try {
    const workspace = await getWorkspaceBySlug(db, actor, ws);
    assertCan(actor, "tag.manage", { type: "workspace", workspaceId: workspace.id });

    rows = await listTagUsage(db, workspace.id);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <RuledSection
      id="tags-register"
      title="Tags"
      description="Tags are shared by every project in this workspace. Rename, recolor or delete them here."
    >
      <TagsTable tags={rows.map((r) => ({ ...r, itemCount: Number(r.itemCount) }))} />
    </RuledSection>
  );
}

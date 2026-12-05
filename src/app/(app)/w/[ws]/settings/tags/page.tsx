import { count, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { assertCan } from "@/server/authz";
import { db } from "@/server/db";
import { tags, workItemTags } from "@/server/db/schema";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";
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

    rows = await db
      .select({ id: tags.id, name: tags.name, color: tags.color, itemCount: count(workItemTags.id) })
      .from(tags)
      .leftJoin(workItemTags, eq(workItemTags.tagId, tags.id))
      .where(eq(tags.workspaceId, workspace.id))
      .groupBy(tags.id, tags.name, tags.color)
      .orderBy(tags.name);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h2>Tags</h2>
        </CardTitle>
        <CardDescription>
          Tags are shared by every project in this workspace. Rename, recolor or delete them here.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TagsTable tags={rows.map((r) => ({ ...r, itemCount: Number(r.itemCount) }))} />
      </CardContent>
    </Card>
  );
}

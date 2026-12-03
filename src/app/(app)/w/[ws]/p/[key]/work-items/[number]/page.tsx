import { notFound } from "next/navigation";
import { WorkItemDetailView } from "@/components/work-items/work-item-detail";
import { db } from "@/server/db";
import { getWorkItemDetail } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

export default async function WorkItemDetailPage({
  params,
}: {
  params: Promise<{ ws: string; key: string; number: string }>;
}) {
  const { ws, key, number } = await params;
  const actor = await requireActor();
  const parsedNumber = Number(number);

  let item: Awaited<ReturnType<typeof getWorkItemDetail>>;
  try {
    if (!Number.isInteger(parsedNumber)) throw new AppError("NOT_FOUND", "Not found");
    item = await getWorkItemDetail(db, actor, ws, key, parsedNumber);
  } catch (error) {
    if (error instanceof AppError && error.code === "NOT_FOUND") notFound();
    throw error;
  }

  return <WorkItemDetailView item={item} />;
}

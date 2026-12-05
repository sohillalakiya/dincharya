import { and, eq } from "drizzle-orm";
import { DEFAULT_TIMEZONE } from "@/lib/timezones";
import { createWorkspaceSchema, updateWorkspaceSchema } from "@/lib/validation/workspaces";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

const DEFAULT_SCHEDULE = {
  timezone: DEFAULT_TIMEZONE,
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

/** True for the Postgres unique-violation raised by `workspaces_org_id_slug_idx`. */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
}

/**
 * Fills in omitted schedule fields with the defaults, then checks plan-due is before EOD-due
 * (zero-padded "HH:mm" strings compare correctly with `<`). Throws `VALIDATION` otherwise.
 */
function resolveSchedule(input: {
  timezone?: string;
  workingDays?: number[];
  planDueTime?: string;
  eodDueTime?: string;
}) {
  const timezone = input.timezone ?? DEFAULT_SCHEDULE.timezone;
  const workingDays = input.workingDays ?? DEFAULT_SCHEDULE.workingDays;
  const planDueTime = input.planDueTime ?? DEFAULT_SCHEDULE.planDueTime;
  const eodDueTime = input.eodDueTime ?? DEFAULT_SCHEDULE.eodDueTime;
  if (planDueTime >= eodDueTime) {
    throw new AppError("VALIDATION", "Plan due time must be before EOD due time");
  }
  return { timezone, workingDays, planDueTime, eodDueTime };
}

/** Creates a workspace in the actor's org. Super-Admin-only; throws `VALIDATION`, `NOT_FOUND` or `CONFLICT`. */
export async function createWorkspace(db: Db, actor: Actor, input: unknown) {
  assertCan(actor, "workspace.create", { type: "org" });

  const parsed = createWorkspaceSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { name, slug } = parsed.data;
  const { timezone, workingDays, planDueTime, eodDueTime } = resolveSchedule(parsed.data);

  try {
    const [ws] = await db
      .insert(workspaces)
      .values({ orgId: actor.orgId, name, slug, timezone, workingDays, planDueTime, eodDueTime })
      .returning();
    return ws;
  } catch (error) {
    if (isUniqueViolation(error)) throw new AppError("CONFLICT", "A workspace with this slug already exists");
    throw error;
  }
}

/**
 * Updates a workspace's name and schedule. The slug is immutable and never touched here.
 * Requires `workspace.manage`; throws `VALIDATION`, or `NOT_FOUND` when the workspace is missing,
 * outside the actor's org, or not manageable by the actor.
 */
export async function updateWorkspace(db: Db, actor: Actor, input: unknown) {
  const parsed = updateWorkspaceSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workspaceId, name } = parsed.data;
  const { timezone, workingDays, planDueTime, eodDueTime } = resolveSchedule(parsed.data);

  const [existing] = await db
    .select({ id: workspaces.id })
    .from(workspaces)
    .where(and(eq(workspaces.id, workspaceId), eq(workspaces.orgId, actor.orgId)));
  if (!existing) throw new AppError("NOT_FOUND", "Not found");

  assertCan(actor, "workspace.manage", { type: "workspace", workspaceId });

  const [ws] = await db
    .update(workspaces)
    .set({ name, timezone, workingDays, planDueTime, eodDueTime })
    .where(eq(workspaces.id, workspaceId))
    .returning();
  return ws;
}

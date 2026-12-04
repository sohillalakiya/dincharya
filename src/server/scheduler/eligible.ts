import { and, eq, inArray } from "drizzle-orm";
import { isMemberOn } from "@/lib/membership";
import type { createDb } from "@/server/db";
import { leaves, projectMembers, user } from "@/server/db/schema";
import type { WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

export type EligibleMember = { userId: string; name: string; isLead: boolean };

/**
 * The members the scheduled checks look at for one project and one workspace-local date: a member
 * of the project on that date (`isMemberOn`: joined on or before it, not removed on or before it),
 * not deactivated (`user.banned`), and not on full-day leave. Half-day leave counts as working, and
 * leads are eligible too, because leads are participants. Sorted by name.
 *
 * Removing someone from a workspace also removes their project memberships (`removeWorkspaceMember`),
 * so the project membership alone decides; a removed member drops out from the removal date on.
 */
export async function getEligibleMembers(
  db: Db,
  { projectId, date, ws }: { projectId: string; date: string; ws: WsClock },
): Promise<EligibleMember[]> {
  const rows = await db
    .select({
      userId: user.id,
      name: user.name,
      banned: user.banned,
      role: projectMembers.role,
      joinedAt: projectMembers.joinedAt,
      removedAt: projectMembers.removedAt,
    })
    .from(projectMembers)
    .innerJoin(user, eq(projectMembers.userId, user.id))
    .where(eq(projectMembers.projectId, projectId));

  const members = rows.filter((r) => !r.banned && isMemberOn({ joinedAt: r.joinedAt, removedAt: r.removedAt }, date, ws));
  if (members.length === 0) return [];

  const fullDayLeave = await db
    .select({ userId: leaves.userId })
    .from(leaves)
    .where(
      and(
        inArray(
          leaves.userId,
          members.map((m) => m.userId),
        ),
        eq(leaves.date, date),
        eq(leaves.part, "full"),
      ),
    );
  const onLeave = new Set(fullDayLeave.map((l) => l.userId));

  return members
    .filter((m) => !onLeave.has(m.userId))
    .map((m) => ({ userId: m.userId, name: m.name, isLead: m.role === "lead" }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

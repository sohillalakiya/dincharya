import { randomUUID } from "node:crypto";
import { redirect, unstable_rethrow } from "next/navigation";
import type { ZodType } from "zod";
import { logError } from "./log";
import { type ActionResult, AppError, fail, fromZodError } from "./result";
import { type Actor, getActor } from "./session";

/**
 * Wraps a Server Action: loads the actor, parses the input, runs the handler and maps errors.
 * No valid session gives `UNAUTHENTICATED`; a pending password change redirects to `/change-password`
 * unless `allowMustChangePassword` is set.
 */
export function defineAction<I, O>(
  schema: ZodType<I>,
  handler: (actor: Actor, input: I) => Promise<ActionResult<O>>,
  opts?: { allowMustChangePassword?: boolean },
) {
  return async (input: I): Promise<ActionResult<O>> => {
    const actor = await getActor();
    if (!actor) return fail("UNAUTHENTICATED", "Your session has ended. Please log in again.");
    if (actor.mustChangePassword && !opts?.allowMustChangePassword) redirect("/change-password");

    const parsed = schema.safeParse(input);
    if (!parsed.success) return fromZodError(parsed.error);

    try {
      return await handler(actor, parsed.data);
    } catch (error) {
      // Let redirect() and notFound() thrown by the handler reach Next.js.
      unstable_rethrow(error);
      if (error instanceof AppError) return fail(error.code, error.message, error.fieldErrors);
      logError(randomUUID(), error);
      return fail("INTERNAL", "Something went wrong");
    }
  };
}

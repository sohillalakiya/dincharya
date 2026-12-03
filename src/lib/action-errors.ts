/**
 * `fromZodError` (see `src/server/result.ts`) always sets `message` to the generic "Validation
 * failed" and puts the actual per-field reasons in `fieldErrors`. Forms should show those instead
 * of the generic message whenever they're present.
 */
export function errorMessage(result: { message: string; fieldErrors?: Record<string, string[]> }): string {
  if (!result.fieldErrors) return result.message;
  const messages = Object.values(result.fieldErrors).flat();
  return messages.length > 0 ? messages.join(" ") : result.message;
}

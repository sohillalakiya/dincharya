/**
 * `Intl.supportedValuesOf("timeZone")` normalizes some IANA zones to their canonical name (e.g.
 * "Asia/Kolkata" -> "Asia/Calcutta"), so a stored value may be missing from that list. Ensures the
 * current value is always a selectable option, so a <select> built from it never silently falls
 * back to some other zone.
 */
export function withCurrentTimezone(supported: readonly string[], current: string): string[] {
  return supported.includes(current) ? [...supported] : [current, ...supported];
}

/** The zone a new workspace gets, and the one the logged-out sign-in leaf prints today's date in. */
export const DEFAULT_TIMEZONE = "Asia/Kolkata";

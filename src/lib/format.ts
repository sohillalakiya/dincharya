import { TZDate } from "@date-fns/tz";
import { format, parseISO } from "date-fns";

/**
 * A stored `YYYY-MM-DD` day for display, for example "Sat, 5 Dec 2026". The string is already the
 * workspace's local date, so this needs no timezone and gives the same text on the server and client.
 */
export function formatDay(date: string): string {
  return format(parseISO(date), "EEE, d MMM yyyy");
}

// Timestamps are shown in the workspace's timezone, never the machine's: the server (UTC on Vercel)
// and the browser would otherwise print different times, and a client component would hydrate with
// a mismatch. Fixed English patterns keep the text identical wherever it renders.
function inZone(value: Date | string, timeZone: string): TZDate {
  return new TZDate(typeof value === "string" ? new Date(value) : value, timeZone);
}

/** An instant as date and time in `timeZone`, for example "4 Dec 2026, 10:26 PM". */
export function formatDateTime(value: Date | string, timeZone: string): string {
  return format(inZone(value, timeZone), "d MMM yyyy, h:mm a");
}

/** An instant's time of day in `timeZone`, for example "10:30 AM". */
export function formatTime(value: Date | string, timeZone: string): string {
  return format(inZone(value, timeZone), "h:mm a");
}

/** An instant's wall-clock time in `timeZone` with seconds, for example "9:05:07 AM" (Today's live clock). */
export function formatClock(value: Date | string, timeZone: string): string {
  return format(inZone(value, timeZone), "h:mm:ss a");
}

/** An instant's calendar date in `timeZone`, for example "5 Dec 2026". */
export function formatDate(value: Date | string, timeZone: string): string {
  return format(inZone(value, timeZone), "d MMM yyyy");
}

/** The weekday of a `yyyy-MM-dd` date in Hindi (शनिवार), as an office wall calendar prints it. */
export function hindiWeekday(date: string): string {
  return new Intl.DateTimeFormat("hi-IN", { weekday: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

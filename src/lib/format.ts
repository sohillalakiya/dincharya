import { format, parseISO } from "date-fns";

/**
 * A stored `YYYY-MM-DD` day for display, for example "Sat, 5 Dec 2026". The string is already the
 * workspace's local date, so this needs no timezone and gives the same text on the server and client.
 */
export function formatDay(date: string): string {
  return format(parseISO(date), "EEE, d MMM yyyy");
}

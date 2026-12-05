import { format } from "date-fns";
import { TZDate } from "@date-fns/tz";

export type WsClock = {
  timezone: string;
  workingDays: number[];
  planDueTime: string;
  eodDueTime: string;
};

function parseDateString(date: string): [number, number, number] {
  const [year, month, day] = date.split("-").map(Number);
  return [year, month, day];
}

function parseTimeString(time: string): [number, number] {
  const [hour, minute] = time.split(":").map(Number);
  return [hour, minute];
}

function dueTimeFor(ws: WsClock, kind: "plan" | "eod"): string {
  return kind === "plan" ? ws.planDueTime : ws.eodDueTime;
}

export function localDate(ws: WsClock, now: Date): string {
  return format(TZDate.tz(ws.timezone, now), "yyyy-MM-dd");
}

export function dueAt(ws: WsClock, kind: "plan" | "eod", date: string): Date {
  const [year, month, day] = parseDateString(date);
  const [hour, minute] = parseTimeString(dueTimeFor(ws, kind));
  return new Date(TZDate.tz(ws.timezone, year, month - 1, day, hour, minute));
}

export function isPastDue(ws: WsClock, kind: "plan" | "eod", now: Date, date: string = localDate(ws, now)): boolean {
  return now.getTime() >= dueAt(ws, kind, date).getTime();
}

/** 1 (Monday) to 7 (Sunday) for a `YYYY-MM-DD` date. */
export function isoDayOfWeek(date: string): number {
  const [year, month, day] = parseDateString(date);
  const utcDay = new Date(Date.UTC(year, month - 1, day)).getUTCDay();
  return utcDay === 0 ? 7 : utcDay;
}

export function isWorkingDay(ws: WsClock, date: string, holidays: Set<string>): boolean {
  return ws.workingDays.includes(isoDayOfWeek(date)) && !holidays.has(date);
}

/** A `YYYY-MM-DD` date moved by `days` calendar days. */
export function shiftDateString(date: string, days: number): string {
  const [year, month, day] = parseDateString(date);
  const shifted = new Date(Date.UTC(year, month - 1, day) + days * 86_400_000);
  return shifted.toISOString().slice(0, 10);
}

export function previousWorkingDay(ws: WsClock, date: string, holidays: Set<string>): string {
  let candidate = shiftDateString(date, -1);
  while (!isWorkingDay(ws, candidate, holidays)) {
    candidate = shiftDateString(candidate, -1);
  }
  return candidate;
}

export function nextWorkingDay(ws: WsClock, date: string, holidays: Set<string>): string {
  let candidate = shiftDateString(date, 1);
  while (!isWorkingDay(ws, candidate, holidays)) {
    candidate = shiftDateString(candidate, 1);
  }
  return candidate;
}

export function isLocked(ws: WsClock, date: string, holidays: Set<string>, now: Date): boolean {
  const lockAt = dueAt(ws, "plan", nextWorkingDay(ws, date, holidays));
  return now.getTime() >= lockAt.getTime();
}

/**
 * The next scheduled tick strictly after `now`: minute 45 of an odd UTC hour, which is minute 15 of
 * an odd hour in Asia/Kolkata (01:15, 03:15, ... 23:15 IST), the same times as the GitHub Actions cron
 * `45 1-23/2 * * *` (see docs/architecture/scheduler.md). Used by `pnpm tick:loop`.
 */
export function nextTickAt(now: Date): Date {
  const candidate = new Date(now);
  candidate.setUTCMinutes(45, 0, 0);
  if (candidate.getUTCHours() % 2 === 0) candidate.setUTCHours(candidate.getUTCHours() + 1);
  while (candidate.getTime() <= now.getTime()) candidate.setUTCHours(candidate.getUTCHours() + 2);
  return candidate;
}

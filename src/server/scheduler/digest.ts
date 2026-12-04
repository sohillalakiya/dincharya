import type {
  DigestMember,
  DigestOpenBlocker,
  DigestOverEstimateItem,
  DigestPayload,
  DigestUnfinishedEntry,
} from "@/lib/notifications";

export type DigestInput = {
  noPlan: DigestMember[];
  missingEod: DigestMember[];
  unfinished: DigestUnfinishedEntry[];
  openBlockers: DigestOpenBlocker[];
  overEstimate: DigestOverEstimateItem[];
};

/**
 * The `eod_digest` sections for one project and day. Only non-empty sections are kept, and `null`
 * means there is nothing to report, so no digest is sent (agent's call: empty alerts are not sent).
 * "No plan" and "Missing EOD" stay separate keys: they ask the lead for different follow-ups.
 */
export function buildDigest(input: DigestInput): DigestPayload | null {
  const digest: DigestPayload = {};
  if (input.noPlan.length > 0) digest.noPlan = input.noPlan;
  if (input.missingEod.length > 0) digest.missingEod = input.missingEod;
  if (input.unfinished.length > 0) digest.unfinished = input.unfinished;
  if (input.openBlockers.length > 0) digest.openBlockers = input.openBlockers;
  if (input.overEstimate.length > 0) digest.overEstimate = input.overEstimate;
  return Object.keys(digest).length === 0 ? null : digest;
}

import { createHash, timingSafeEqual } from "node:crypto";

const sha256 = (value: string) => createHash("sha256").update(value).digest();

/**
 * True when `header` is exactly `Bearer <secret>`. The token and the secret are compared as SHA-256
 * digests with `timingSafeEqual`: both digests are 32 bytes, so a token of a different length can't
 * throw (as `timingSafeEqual` on unequal lengths would) or leak the secret's length through timing.
 */
export function isValidCronAuth(header: string | null, secret: string): boolean {
  if (!header || !secret) return false;
  const prefix = "Bearer ";
  if (!header.startsWith(prefix)) return false;
  return timingSafeEqual(sha256(header.slice(prefix.length)), sha256(secret));
}

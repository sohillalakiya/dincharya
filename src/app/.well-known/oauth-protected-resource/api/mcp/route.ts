import { metadataPreflight, protectedResourceMetadata } from "@/server/oauth-metadata";

/** OAuth protected resource metadata for /api/mcp (RFC 9728, `ISSUES.md` M2). */
export const GET = protectedResourceMetadata;
export const OPTIONS = metadataPreflight;

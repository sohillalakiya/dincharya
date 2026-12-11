import { authorizationServerMetadata, metadataPreflight } from "@/server/oauth-metadata";

/** OAuth authorization server metadata (RFC 8414) for Better Auth at /api/auth (`ISSUES.md` M2). */
export const GET = authorizationServerMetadata;
export const OPTIONS = metadataPreflight;

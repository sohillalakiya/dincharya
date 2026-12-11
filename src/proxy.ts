import { getSessionCookie } from "better-auth/cookies";
import { type NextRequest, NextResponse } from "next/server";

// Optimistic check only (no DB): requireActor and defineAction validate the session itself.
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  // Skips /login itself (no redirect loop), the auth API, OAuth discovery (/.well-known, read by AI
  // apps with no session, M2) and static files.
  matcher: ["/((?!login|api|\\.well-known|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"],
};

import { getSessionCookie } from "better-auth/cookies";
import { type NextRequest, NextResponse } from "next/server";

// Optimistic check only (no DB): requireActor and defineAction validate the session itself.
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = {
  // Skips /login itself (no redirect loop), the auth API and static files.
  matcher: ["/((?!login|api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)"],
};

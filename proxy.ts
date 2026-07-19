import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Optimistic check only — presence of the cookie, not signature verification.
// The real authorization boundary is app/(app)/layout.tsx (getSession()).
export function proxy(request: NextRequest) {
  const hasSession = request.cookies.has("essay_guide_session");
  if (!hasSession) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/feedback/:path*",
    "/admin/:path*",
    "/course/:path*",
    "/community/:path*",
    "/settings/:path*",
  ],
};

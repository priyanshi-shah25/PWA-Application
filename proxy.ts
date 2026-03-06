import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const PUBLIC_ROUTES = ["/login", "/forgot-password"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Check for Token
  const accessToken = request.cookies.get("accessToken")?.value;
  const isAuthenticated = !!accessToken;

  // 2. Determine if route is public
  const isPublicRoute = PUBLIC_ROUTES.some((route) =>
    pathname.startsWith(route),
  );

  // 3. LOGIC: If user is logged in...
  if (isAuthenticated) {
    if (isPublicRoute) {
      // Redirect to /dashboard if trying to access login/public pages while logged in
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  // 4. LOGIC: If user is NOT logged in...
  if (!isAuthenticated) {
    if (!isPublicRoute) {
      // Redirect to /login if trying to access protected pages while logged out
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 5. Allow request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - api routes (exclude standard next.js api routes from auth check if needed, but usually we want to protect them too unless public)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|sw.js|offline.html|icon-192x192|icon-512x512|apple-touch-icon|.*\\.[^/]+$).*)",
  ],
};

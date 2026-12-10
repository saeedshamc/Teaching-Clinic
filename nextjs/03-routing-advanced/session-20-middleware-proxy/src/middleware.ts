import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Auth check — redirect to login if no token on protected routes
  const protectedPaths = ["/dashboard", "/settings"];
  const isProtected = protectedPaths.some(p => pathname.startsWith(p));
  const token = request.cookies.get("session-token");

  if (isProtected && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 2. Locale detection — simple example
  if (pathname === "/") {
    const locale = request.cookies.get("locale")?.value || "en";
    return NextResponse.rewrite(new URL(`/${locale}`, request.url));
  }

  // 3. Add security header
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  return response;
}

export const config = {
  matcher: [
    // همهٔ مسیرها به‌جز static files و api
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

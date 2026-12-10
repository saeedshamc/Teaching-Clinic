import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// در اپ واقعی token را verify می‌کنید
export function middleware(request: NextRequest) {
  const token = request.cookies.get("session")?.value;
  const isAdmin = request.nextUrl.pathname.startsWith("/admin");

  if (isAdmin && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin/:path*"] };

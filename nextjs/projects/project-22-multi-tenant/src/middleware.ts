import { NextRequest, NextResponse } from "next/server";

// middleware برای تشخیص tenant از subdomain یا path
// مثال: acme.localhost:3000 → tenant=acme
// یا: localhost:3000/acme/... → tenant=acme
export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const subdomain = host.split(".")[0];

  // اگر subdomain معتبر است، به route داخلی tenant هدایت کن
  if (subdomain && subdomain !== "localhost" && subdomain !== "127") {
    const url = req.nextUrl.clone();
    url.pathname = `/t/${subdomain}${url.pathname === "/" ? "" : url.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

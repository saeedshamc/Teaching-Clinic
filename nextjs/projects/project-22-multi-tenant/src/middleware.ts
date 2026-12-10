import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const TENANTS = ["acme", "globex", "initech"];
const RESERVED = ["api", "_next", "favicon.ico"];

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") ?? "";
  const path = req.nextUrl.pathname;

  // acme.localhost:3000 → /acme/...
  const subdomain = host.split(".")[0];
  if (TENANTS.includes(subdomain) && !path.startsWith(`/${subdomain}`)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${subdomain}${path === "/" ? "" : path}`;
    return NextResponse.rewrite(url);
  }

  // fallback: /acme/... path-based
  const firstSegment = path.split("/")[1];
  if (TENANTS.includes(firstSegment)) {
    return NextResponse.next();
  }

  if (!RESERVED.includes(firstSegment)) {
    return NextResponse.rewrite(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };

import { NextRequest, NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;

  // در نسخهٔ واقعی: DB lookup → record click → redirect
  // اینجا از کوکی برای دموی redirect استفاده می‌کنیم
  const cookieStore = await cookies();
  const stored = cookieStore.get(`link-${code}`)?.value;

  if (stored) {
    return NextResponse.redirect(stored);
  }

  return NextResponse.redirect(new URL("/", req.url));
}

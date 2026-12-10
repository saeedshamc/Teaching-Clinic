import { NextRequest, NextResponse } from "next/server";
import { getLink } from "@/lib/store";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const link = getLink(code);
  if (!link) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.redirect(link.url);
}

import { NextRequest, NextResponse } from "next/server";
import { generateCode, saveLink, allLinks } from "@/lib/store";

export async function POST(req: NextRequest) {
  const { url } = await req.json();
  if (!url || typeof url !== "string") {
    return NextResponse.json({ error: "url required" }, { status: 400 });
  }
  try {
    new URL(url.startsWith("http") ? url : `https://${url}`);
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 });
  }

  const code = generateCode();
  const finalUrl = url.startsWith("http") ? url : `https://${url}`;
  saveLink(code, finalUrl);
  return NextResponse.json({ code, shortUrl: `/s/${code}` });
}

export async function GET() {
  return NextResponse.json({ links: allLinks() });
}

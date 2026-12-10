import { NextRequest, NextResponse } from "next/server";
import { generatePosts, PAGE_SIZE } from "@/lib/posts";

export async function GET(req: NextRequest) {
  const page = Number(req.nextUrl.searchParams.get("page") ?? "1");
  const all = generatePosts(page * PAGE_SIZE);
  const posts = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return NextResponse.json({ posts, hasMore: posts.length === PAGE_SIZE });
}

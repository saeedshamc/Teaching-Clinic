import { NextRequest, NextResponse } from "next/server";
import { getPosts, createPost, getPost, updatePost, deletePost } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const status = searchParams.get("status");
  const sort = searchParams.get("sort") || "createdAt";
  const order = searchParams.get("order") || "desc";

  const allPosts = await getPosts();
  let filtered = allPosts;
  if (status) filtered = filtered.filter(p => p.status === status);
  filtered = [...filtered].sort((a, b) =>
    order === "asc" ? a[sort] > b[sort] ? 1 : -1 : a[sort] < b[sort] ? 1 : -1
  );

  const total = filtered.length;
  const offset = (page - 1) * limit;
  const posts = filtered.slice(offset, offset + limit);

  return NextResponse.json({
    data: posts,
    pagination: {
      page, limit, total,
      pages: Math.ceil(total / limit),
      hasNext: page < Math.ceil(total / limit),
      hasPrev: page > 1,
    },
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.title) {
      return NextResponse.json(
        { error: { message: "Title required", code: "VALIDATION", status: 400 } },
        { status: 400 }
      );
    }
    const post = await createPost(body);
    return NextResponse.json(post, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: { message: "Invalid JSON", code: "PARSE", status: 400 } },
      { status: 400 }
    );
  }
}

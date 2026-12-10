import { posts } from "@/lib/social";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? 10);
  const offset = Number(searchParams.get("offset") ?? 0);

  const slice = posts.slice(offset, offset + limit);
  return Response.json({
    posts: slice,
    hasMore: offset + limit < posts.length,
    total: posts.length,
  });
}

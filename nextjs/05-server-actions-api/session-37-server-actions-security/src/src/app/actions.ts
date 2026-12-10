"use server";

import { z } from "zod";
import { headers } from "next/headers";

const PostSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().max(5000),
});

const posts: any[] = [];
const rateLimitMap = new Map<string, number[]>();

function isRateLimited(key: string, limit = 10, windowMs = 60000): boolean {
  const now = Date.now();
  const requests = rateLimitMap.get(key) || [];
  const recent = requests.filter(t => now - t < windowMs);
  if (recent.length >= limit) return true;
  recent.push(now);
  rateLimitMap.set(key, recent);
  return false;
}

async function getClientIP(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0] || "unknown";
}

export async function createPost(prevState: any, formData: FormData) {
  // 1. Rate limiting
  const ip = await getClientIP();
  if (isRateLimited(`create:${ip}`, 5, 60000)) {
    return { error: "Too many requests. Try again later." };
  }

  // 2. Validate input
  const raw = {
    title: formData.get("title"),
    content: formData.get("content"),
  };
  const result = PostSchema.safeParse(raw);
  if (!result.success) {
    return { error: result.error.errors[0].message };
  }

  // 3. Auth check (simplified — real app uses session)
  // const session = await auth();
  // if (!session) return { error: "Unauthorized" };

  // 4. Create
  const post = { id: posts.length + 1, ...result.data, createdAt: new Date().toISOString() };
  posts.push(post);
  return { success: true, post };
}

export async function getPosts() {
  return posts;
}

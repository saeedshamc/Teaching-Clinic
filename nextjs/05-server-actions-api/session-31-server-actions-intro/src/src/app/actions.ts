"use server";

// Mock database
const posts: { id: number; title: string }[] = [];

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  if (!title?.trim()) return { error: "Title required" };

  const post = { id: posts.length + 1, title };
  posts.push(post);
  return { success: true, post };
}

export async function getPosts() {
  return posts;
}

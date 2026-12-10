"use server";

import { revalidatePath, revalidateTag } from "next/cache";

const posts: { id: number; title: string; content: string }[] = [
  { id: 1, title: "First Post", content: "Hello world" },
  { id: 2, title: "Second Post", content: "Next.js is great" },
];

export async function getPosts() {
  return posts;
}

export async function getPost(id: number) {
  return posts.find(p => p.id === id);
}

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  if (!title?.trim()) return { error: "Title required" };

  const post = { id: Date.now(), title, content };
  posts.push(post);
  revalidatePath("/");
  revalidateTag("posts");
  return { success: true, post };
}

export async function updatePost(id: number, formData: FormData) {
  const post = posts.find(p => p.id === id);
  if (!post) return { error: "Not found" };

  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  if (!title?.trim()) return { error: "Title required" };

  post.title = title;
  post.content = content;
  revalidatePath("/");
  revalidateTag("posts");
  return { success: true };
}

export async function deletePost(id: number) {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return { error: "Not found" };
  posts.splice(index, 1);
  revalidatePath("/");
  revalidateTag("posts");
  return { success: true };
}

"use server";

import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

const posts: any[] = [];

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
  posts.push({ id: Date.now(), title: formData.get("title"), author: session.user?.email });
  revalidatePath("/dashboard");
}

export async function deletePost(id: number) {
  const session = await auth();
  if ((session?.user as any)?.role !== "admin") throw new Error("Forbidden");
  const idx = posts.findIndex((p) => p.id === id);
  if (idx > -1) posts.splice(idx, 1);
  revalidatePath("/dashboard");
}

export async function getPosts() {
  return posts;
}

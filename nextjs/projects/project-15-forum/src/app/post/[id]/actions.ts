"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Server Actions دمو — در production با DB کار می‌کنند
export async function vote(formData: FormData) {
  const id = Number(formData.get("id"));
  const dir = formData.get("dir") === "up" ? 1 : -1;
  // posts.find(p => p.id === id).votes += dir
  revalidatePath("/");
  redirect("/");
}

export async function addComment(formData: FormData) {
  const postId = Number(formData.get("postId"));
  const parentId = formData.get("parentId") ? Number(formData.get("parentId")) : null;
  const author = String(formData.get("author") ?? "");
  const text = String(formData.get("text") ?? "");
  if (!author.trim() || !text.trim()) return;
  // comments.push({ id: Date.now(), author, text, date: new Date().toISOString(), votes: 0 })
  revalidatePath(`/post/${postId}`);
}

export async function createPost(formData: FormData) {
  const title = String(formData.get("title") ?? "");
  const category = String(formData.get("category") ?? "عمومی");
  const author = String(formData.get("author") ?? "");
  const content = String(formData.get("content") ?? "");
  if (!title.trim() || !author.trim() || !content.trim()) return;
  // posts.unshift({ id: Date.now(), title, category, author, content, date: ..., views: 0, votes: 0, comments: [] })
  redirect("/");
}

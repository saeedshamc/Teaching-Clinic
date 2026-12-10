"use server";

import { PostSchema } from "@/lib/schemas";
import { revalidatePath } from "next/cache";

const posts: any[] = [];

export interface ActionState {
  error?: string;
  fieldErrors?: Record<string, string>;
  success?: boolean;
}

export async function createPost(prevState: ActionState, formData: FormData): Promise<ActionState> {
  const raw = {
    title: formData.get("title"),
    content: formData.get("content"),
    published: formData.get("published") === "on",
  };

  const result = PostSchema.safeParse(raw);
  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    result.error.errors.forEach(e => {
      const key = e.path[0] as string;
      if (!fieldErrors[key]) fieldErrors[key] = e.message;
    });
    return { fieldErrors };
  }

  posts.push({ id: posts.length + 1, ...result.data });
  revalidatePath("/");
  return { success: true };
}

export async function getPosts() {
  return posts;
}

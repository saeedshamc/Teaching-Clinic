"use server";

import { z } from "zod";
import { comments } from "@/lib/data";
import { revalidatePath } from "next/cache";

const schema = z.object({
  topicId: z.number(),
  author: z.string().min(1).max(50),
  body: z.string().min(1).max(2000),
});

export async function addComment(formData: FormData) {
  const parsed = schema.safeParse({
    topicId: Number(formData.get("topicId")),
    author: formData.get("author"),
    body: formData.get("body"),
  });
  if (!parsed.success) return { error: "نظر نامعتبر" };

  comments.push({
    id: Date.now(),
    topicId: parsed.data.topicId,
    author: parsed.data.author,
    body: parsed.data.body,
    at: new Date().toISOString().slice(0, 10),
  });
  revalidatePath(`/topic/${parsed.data.topicId}`);
  return { success: true };
}

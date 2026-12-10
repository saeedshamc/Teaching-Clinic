"use server";

import { z } from "zod";
import { addMessage, getMessages } from "@/lib/messages";
import { revalidatePath } from "next/cache";

const schema = z.object({
  author: z.string().min(1).max(50),
  text: z.string().min(1).max(1000),
});

export async function sendMessage(formData: FormData) {
  const parsed = schema.safeParse({
    author: formData.get("author") ?? "مهمان",
    text: formData.get("text"),
  });
  if (!parsed.success) return { error: "پیام نامعتبر" };

  addMessage(parsed.data.author, parsed.data.text);
  revalidatePath("/");
  return { success: true };
}

export async function fetchMessages() {
  return getMessages();
}

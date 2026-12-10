"use server";

import { z } from "zod";
import { addMessage, getMessages, deleteMessage } from "@/lib/chat";
import { revalidatePath } from "next/cache";

const sendSchema = z.object({
  channel: z.string().min(1).max(50),
  author: z.string().min(1).max(50),
  text: z.string().min(1).max(1000),
});

export async function sendMessage(formData: FormData) {
  const parsed = sendSchema.safeParse({
    channel: formData.get("channel"),
    author: formData.get("author") ?? "مهمان",
    text: formData.get("text"),
  });
  if (!parsed.success) return { error: "پیام نامعتبر" };

  addMessage(parsed.data.channel, parsed.data.author, parsed.data.text);
  revalidatePath(`/chat/${parsed.data.channel}`);
  return { success: true };
}

export async function fetchMessages(channel: string) {
  "use server";
  return getMessages(channel);
}

export async function removeMessage(id: number) {
  "use server";
  return deleteMessage(id);
}

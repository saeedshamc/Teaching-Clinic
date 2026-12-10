"use server";

import { z } from "zod";

const waitlistSchema = z.object({ email: z.string().email("ایمیل نامعتبر است") });
const contactSchema = z.object({
  name: z.string().min(2, "نام باید حداقل ۲ کاراکتر باشد"),
  email: z.string().email("ایمیل نامعتبر است"),
  message: z.string().min(10, "پیام باید حداقل ۱۰ کاراکتر باشد"),
});

export async function joinWaitlist(formData: FormData) {
  const parsed = waitlistSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  return { success: true, email: parsed.data.email };
}

export async function sendContact(formData: FormData) {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  // در production: ایمیل یا ticket system
  return { success: true, name: parsed.data.name };
}

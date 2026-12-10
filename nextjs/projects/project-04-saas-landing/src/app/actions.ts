"use server";

import { z } from "zod";

const schema = z.object({ email: z.string().email("ایمیل نامعتبر است") });

export async function joinWaitlist(formData: FormData) {
  const parsed = schema.safeParse({ email: formData.get("email") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  // در پروژه واقعی: ذخیره در DB یا newsletter service
  return { success: true, email: parsed.data.email };
}

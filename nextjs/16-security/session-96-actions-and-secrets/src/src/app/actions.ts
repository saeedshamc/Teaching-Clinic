"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

const schema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1).max(5000),
});

// در اپ واقعی session را از auth بررسی کنید
export async function createPost(formData: FormData) {
  const parsed = schema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  // TODO: ذخیره در DB با کاربر session
  revalidatePath("/posts");
  return { success: true };
}

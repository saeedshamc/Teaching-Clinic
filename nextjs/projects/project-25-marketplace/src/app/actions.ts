"use server";

import { z } from "zod";
import { listings } from "@/lib/listings";
import { revalidatePath } from "next/cache";

const schema = z.object({
  title: z.string().min(3),
  price: z.coerce.number().positive(),
  category: z.string().min(1),
  description: z.string().min(10),
});

export async function createListing(formData: FormData) {
  const parsed = schema.safeParse({
    title: formData.get("title"),
    price: formData.get("price"),
    category: formData.get("category"),
    description: formData.get("description"),
  });
  if (!parsed.success) return { error: "اطلاعات نامعتبر" };

  listings.push({
    id: Date.now(),
    ...parsed.data,
    seller: "شما",
    condition: "used",
  });
  revalidatePath("/");
  return { success: true };
}

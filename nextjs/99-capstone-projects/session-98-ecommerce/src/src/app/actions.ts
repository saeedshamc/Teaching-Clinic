"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";

const orderSchema = z.object({
  items: z.array(z.object({ productId: z.number(), qty: z.number().min(1) })),
  address: z.string().min(10),
});

export async function createOrder(formData: FormData) {
  const parsed = orderSchema.safeParse(JSON.parse(formData.get("order") as string));
  if (!parsed.success) return { error: "Invalid order" };

  // TODO: transaction در DB
  revalidatePath("/");
  return { success: true, orderId: Date.now() };
}

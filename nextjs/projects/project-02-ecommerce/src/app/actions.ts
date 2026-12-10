"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import type { Order } from "@/lib/products";

const orderSchema = z.object({
  items: z.array(z.object({
    id: z.number(),
    name: z.string(),
    price: z.number().positive(),
    qty: z.number().min(1).max(99),
  })),
  address: z.string().min(10, "آدرس باید حداقل ۱۰ کاراکتر باشد"),
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل نامعتبر است"),
});

// در production: سفارش را در DB ذخیره کنید
const orders: Order[] = [];

export async function createOrder(formData: FormData) {
  let parsed;
  try {
    parsed = orderSchema.safeParse(JSON.parse(formData.get("order") as string));
  } catch {
    return { error: "فرمت سفارش نامعتبر است" };
  }
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const order: Order = {
    id: Date.now(),
    items: parsed.data.items,
    total: parsed.data.items.reduce((s, i) => s + i.price * i.qty, 0),
    address: parsed.data.address,
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  revalidatePath("/orders");
  return { success: true, order };
}

export async function getOrders(): Promise<Order[]> {
  return orders;
}

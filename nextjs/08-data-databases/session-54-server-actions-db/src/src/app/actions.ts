"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const taskSchema = z.object({
  title: z.string().min(1, "Title is required"),
});

export async function addTask(formData: FormData) {
  const title = formData.get("title") as string;
  const parsed = taskSchema.safeParse({ title });
  if (!parsed.success) return { error: parsed.error.flatten() };

  await prisma.task.create({ data: { title } });
  revalidatePath("/");
  return { success: true };
}

export async function toggleTask(id: number) {
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return;
  await prisma.task.update({ where: { id }, data: { done: !task.done } });
  revalidatePath("/");
}

export async function deleteTask(id: number) {
  await prisma.task.delete({ where: { id } });
  revalidatePath("/");
}

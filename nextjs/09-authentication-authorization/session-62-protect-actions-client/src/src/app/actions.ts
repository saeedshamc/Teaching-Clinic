"use server";

import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");

  const title = formData.get("title") as string;
  await prisma.post.create({
    data: { title, authorId: session.user?.id as string },
  });
  revalidatePath("/posts");
}

export async function deletePost(id: number) {
  const session = await auth();
  if (!session) throw new Error("Unauthorized");
  if ((session.user as any).role !== "admin") throw new Error("Forbidden");

  await prisma.post.delete({ where: { id } });
  revalidatePath("/posts");
}

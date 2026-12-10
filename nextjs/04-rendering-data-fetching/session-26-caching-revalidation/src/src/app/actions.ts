// Server Action — on-demand revalidation
"use server";

import { revalidatePath, revalidateTag } from "next/cache";

export async function revalidatePosts() {
  revalidateTag("posts");
  revalidatePath("/");
}

export async function revalidateConfig() {
  revalidateTag("config");
}

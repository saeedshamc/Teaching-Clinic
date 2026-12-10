"use server";

import { files } from "@/lib/files";
import { revalidatePath } from "next/cache";

export async function deleteFile(formData: FormData) {
  const id = Number(formData.get("id"));
  const idx = files.findIndex((f) => f.id === id);
  if (idx >= 0) files.splice(idx, 1);
  revalidatePath("/");
}

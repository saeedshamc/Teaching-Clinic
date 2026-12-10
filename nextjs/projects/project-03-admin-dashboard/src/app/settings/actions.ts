"use server";

import { revalidatePath } from "next/cache";

export async function updateSetting(formData: FormData) {
  const siteName = formData.get("siteName") as string;
  const maintenance = formData.get("maintenance") === "on";
  // در production: در DB ذخیره کنید
  console.log("Settings updated:", { siteName, maintenance });
  revalidatePath("/settings");
  return { success: true, siteName, maintenance };
}

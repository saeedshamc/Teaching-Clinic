"use server";

import { revalidatePath } from "next/cache";

export async function deleteUser(formData: FormData) {
  const userId = formData.get("userId");
  // در اپ واقعی: auth + role check + db.user.delete
  revalidatePath("/admin/users");
  return { success: true };
}

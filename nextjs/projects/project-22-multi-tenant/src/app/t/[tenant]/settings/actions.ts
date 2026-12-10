"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateTenantSettings(tenantId: string, formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const plan = String(formData.get("plan") ?? "free");
  const domain = String(formData.get("domain") ?? "");
  // در production: tenants.update({ where: { id: tenantId }, data: { name, plan, domain } })
  revalidatePath(`/t/${tenantId}`);
  redirect(`/t/${tenantId}/settings?saved=1`);
}

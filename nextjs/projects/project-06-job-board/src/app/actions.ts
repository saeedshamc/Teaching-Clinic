"use server";

import { z } from "zod";

const applySchema = z.object({
  jobId: z.number(),
  name: z.string().min(2, "نام باید حداقل ۲ کاراکتر باشد"),
  email: z.string().email("ایمیل نامعتبر است"),
  phone: z.string().regex(/^09\d{9}$/, "شماره موبایل نامعتبر است"),
  resume: z.string().min(20, "لینک رزومه یا توضیحات باید حداقل ۲۰ کاراکتر باشد"),
});

export async function applyForJob(formData: FormData) {
  const parsed = applySchema.safeParse({
    jobId: Number(formData.get("jobId")),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    resume: formData.get("resume"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  // در production: ذخیره در DB + ارسال ایمیل به HR
  return { success: true, jobId: parsed.data.jobId };
}

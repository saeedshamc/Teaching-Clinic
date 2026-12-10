"use client";

import { useActionState } from "react";
import { applyForJob } from "../../actions";

export default function ApplyForm({ jobId }: { jobId: number }) {
  const [state, action, pending] = useActionState(applyForJob, null);

  return (
    <form action={action} className="apply-form">
      <input type="hidden" name="jobId" value={jobId} />
      <input name="name" placeholder="نام و نام خانوادگی" required />
      <input name="email" type="email" placeholder="ایمیل" required />
      <input name="phone" placeholder="شماره موبایل (09xxxxxxxxx)" required pattern="09\d{9}" />
      <textarea name="resume" placeholder="لینک رزومه یا توضیحات..." required rows={3} />
      <button className="btn" disabled={pending}>{pending ? "..." : "ارسال درخواست"}</button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.success && <p className="form-success">✅ درخواست شما ثبت شد!</p>}
    </form>
  );
}

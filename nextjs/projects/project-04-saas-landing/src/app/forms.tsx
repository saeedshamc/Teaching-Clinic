"use client";

import { useActionState } from "react";
import { joinWaitlist, sendContact } from "./actions";

export function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, null);

  return (
    <form action={action}>
      <input name="email" type="email" placeholder="ایمیل شما" required />
      <button disabled={pending}>{pending ? "..." : "عضویت در لیست انتظار"}</button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.success && <p className="form-success">✅ ایمیل شما ثبت شد: {state.email}</p>}
    </form>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, null);

  return (
    <form action={action} className="contact-form">
      <input name="name" placeholder="نام و نام خانوادگی" required />
      <input name="email" type="email" placeholder="ایمیل" required />
      <textarea name="message" placeholder="پیام شما..." required rows={5} />
      <button className="btn" disabled={pending}>{pending ? "..." : "ارسال پیام"}</button>
      {state?.error && <p className="form-error">{state.error}</p>}
      {state?.success && <p className="form-success">✅ پیام شما ارسال شد، {state.name} عزیز!</p>}
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { joinWaitlist } from "./actions";

export default function WaitlistForm() {
  const [state, action, pending] = useActionState(joinWaitlist, null);

  return (
    <form action={action}>
      <input name="email" type="email" placeholder="ایمیل شما" required />
      <button disabled={pending}>{pending ? "..." : "عضویت در لیست انتظار"}</button>
      {state?.error && <p style={{ color: "#fca5a5", marginTop: ".8rem" }}>{state.error}</p>}
      {state?.success && <p style={{ color: "#4ade80", marginTop: ".8rem" }}>✅ ایمیل شما ثبت شد: {state.email}</p>}
    </form>
  );
}

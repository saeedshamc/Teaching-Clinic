"use client";

import { useActionState } from "react";
import { addComment } from "../actions";

export default function CommentForm({ topicId }: { topicId: number }) {
  const [state, action, pending] = useActionState(addComment, null);

  return (
    <form action={action} className="comment-form">
      <input type="hidden" name="topicId" value={topicId} />
      <input name="author" placeholder="نام شما" required />
      <textarea name="body" placeholder="نظر خود را بنویسید..." required rows={3} />
      <button disabled={pending}>{pending ? "..." : "ارسال نظر"}</button>
      {state?.error && <p style={{ color: "#dc2626", marginTop: ".5rem" }}>{state.error}</p>}
    </form>
  );
}

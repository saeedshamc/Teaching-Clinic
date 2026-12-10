"use client";

import { useActionState } from "react";
import { createPost } from "@/app/actions";

export function PostForm() {
  const [state, formAction, isPending] = useActionState(createPost, {});

  return (
    <form action={formAction}>
      <div>
        <label>Title:</label>
        <input name="title" />
        {state?.fieldErrors?.title && (
          <p style={{ color: "red", fontSize: "12px" }}>{state.fieldErrors.title}</p>
        )}
      </div>
      <div>
        <label>Content:</label>
        <textarea name="content" rows={3} />
        {state?.fieldErrors?.content && (
          <p style={{ color: "red", fontSize: "12px" }}>{state.fieldErrors.content}</p>
        )}
      </div>
      <label>
        <input type="checkbox" name="published" /> Published
      </label>
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Create"}
      </button>
      {state?.success && <p style={{ color: "green" }}>Created!</p>}
    </form>
  );
}

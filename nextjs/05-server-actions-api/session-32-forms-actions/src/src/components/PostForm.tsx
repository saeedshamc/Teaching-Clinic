"use client";

import { useActionState } from "react";
import { createPost, getPosts } from "@/app/actions";
import { SubmitButton } from "@/components/SubmitButton";

export function PostForm() {
  const [state, formAction, isPending] = useActionState(createPost, {});

  return (
    <form action={formAction}>
      <div>
        <label>Title:</label>
        <input name="title" required maxLength={200} />
      </div>
      <div>
        <label>Content:</label>
        <textarea name="content" rows={4} />
      </div>
      {state?.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state?.success && <p style={{ color: "green" }}>Post created!</p>}
      <SubmitButton pending={isPending} />
    </form>
  );
}

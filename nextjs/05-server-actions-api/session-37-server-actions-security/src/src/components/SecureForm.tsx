"use client";

import { useActionState } from "react";
import { createPost } from "@/app/actions";

export function SecureForm() {
  const [state, formAction, isPending] = useActionState(createPost, {});

  return (
    <form action={formAction}>
      <input name="title" placeholder="Title" required maxLength={200} />
      <textarea name="content" placeholder="Content" maxLength={5000} />
      {state?.error && <p style={{ color: "red" }}>{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create"}
      </button>
    </form>
  );
}

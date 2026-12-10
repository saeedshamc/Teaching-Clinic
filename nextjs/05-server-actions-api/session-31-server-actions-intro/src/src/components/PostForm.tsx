"use client";

import { createPost } from "@/app/actions";
import { useState, useTransition } from "react";

export function PostForm() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success?: boolean; error?: string } | null>(null);

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const res = await createPost(formData);
      setResult(res);
    });
  }

  return (
    <form action={handleSubmit}>
      <input name="title" placeholder="Post title" required />
      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create Post"}
      </button>
      {result?.success && <p style={{ color: "green" }}>Created!</p>}
      {result?.error && <p style={{ color: "red" }}>{result.error}</p>}
    </form>
  );
}

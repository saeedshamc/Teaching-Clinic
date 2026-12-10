"use client";

import { createPost } from "./actions";
import { useActionState } from "react";

export default function NewPostForm() {
  const [state, formAction, pending] = useActionState(createPost, null);

  return (
    <form action={formAction} className="max-w-md space-y-3">
      <input name="title" placeholder="Title" required className="w-full border p-2 rounded" />
      <textarea name="content" placeholder="Content" required className="w-full border p-2 rounded h-24" />
      {state?.error && <p className="text-red-600 text-sm">{state.error}</p>}
      <button disabled={pending} className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50">
        {pending ? "Saving..." : "Create"}
      </button>
    </form>
  );
}

"use client";

import { useFormStatus } from "react-dom";

export function SubmitButton({ pending }: { pending?: boolean }) {
  const { pending: formPending } = useFormStatus();
  const isPending = pending || formPending;
  return (
    <button type="submit" disabled={isPending}>
      {isPending ? "Saving..." : "Create Post"}
    </button>
  );
}

"use client";

import { useSession } from "next-auth/react";

export function DeleteButton({ postId }: { postId: number }) {
  const { data: session } = useSession();
  if (!session || (session.user as any).role !== "admin") return null;

  return (
    <button
      onClick={async () => {
        await fetch(`/api/posts/${postId}`, { method: "DELETE" });
      }}
      className="text-red-500 text-sm"
    >
      Delete
    </button>
  );
}

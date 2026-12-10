"use client";

import { useState, useTransition } from "react";
import { vote, addComment } from "./actions";

export function VoteButton({ id, votes, big }: { id: number; votes: number; big?: boolean }) {
  const [pending, startTransition] = useTransition();
  const [localVotes, setLocalVotes] = useState(votes);

  function handle(dir: "up" | "down") {
    setLocalVotes((v) => v + (dir === "up" ? 1 : -1));
    startTransition(async () => {
      const fd = new FormData();
      fd.set("id", String(id));
      fd.set("dir", dir);
      await vote(fd);
    });
  }

  return (
    <div className={`vote ${big ? "big" : ""}`}>
      <button onClick={() => handle("up")} disabled={pending}>▲</button>
      <span>{localVotes}</span>
      <button onClick={() => handle("down")} disabled={pending}>▼</button>
    </div>
  );
}

export function CommentForm({ postId, parentId }: { postId: number; parentId?: number }) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!open) {
    return <button className="reply-btn" onClick={() => setOpen(true)}>+ پاسخ</button>;
  }

  return (
    <form
      className="comment-form"
      action={(fd) => {
        fd.set("postId", String(postId));
        if (parentId) fd.set("parentId", String(parentId));
        startTransition(async () => { await addComment(fd); setOpen(false); });
      }}
    >
      <input name="author" placeholder="نام شما" required />
      <textarea name="text" placeholder="نظر شما..." required />
      <div>
        <button type="submit" disabled={pending}>{pending ? "..." : "ارسال"}</button>
        <button type="button" onClick={() => setOpen(false)}>انصراف</button>
      </div>
    </form>
  );
}

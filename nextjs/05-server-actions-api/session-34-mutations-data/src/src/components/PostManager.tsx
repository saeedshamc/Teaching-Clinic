"use client";

import { useOptimistic, useTransition } from "react";
import { createPost, updatePost, deletePost } from "@/app/actions";

interface Post {
  id: number;
  title: string;
  content: string;
}

export function PostManager({ initialPosts }: { initialPosts: Post[] }) {
  const [posts, setPosts] = useOptimistic(initialPosts);
  const [isPending, startTransition] = useTransition();

  function handleCreate(formData: FormData) {
    const newPost = {
      id: Date.now(),
      title: formData.get("title") as string,
      content: formData.get("content") as string,
    };
    startTransition(async () => {
      setPosts([...posts, newPost]); // optimistic
      await createPost(formData);     // sync
    });
  }

  function handleDelete(id: number) {
    startTransition(async () => {
      setPosts(posts.filter(p => p.id !== id)); // optimistic
      await deletePost(id);
    });
  }

  return (
    <div>
      <form action={handleCreate}>
        <input name="title" placeholder="Title" required />
        <input name="content" placeholder="Content" />
        <button type="submit" disabled={isPending}>Add</button>
      </form>

      <ul>
        {posts.map(p => (
          <li key={p.id}>
            <strong>{p.title}</strong> — {p.content}
            <button onClick={() => handleDelete(p.id)} disabled={isPending}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

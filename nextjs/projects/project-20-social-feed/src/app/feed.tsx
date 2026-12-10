"use client";

import { useState } from "react";
import type { Post } from "@/lib/posts";

export default function Feed({ initial }: { initial: Post[] }) {
  const [posts, setPosts] = useState(initial);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [liked, setLiked] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);

  async function loadMore() {
    setLoading(true);
    const res = await fetch(`/api/posts?page=${page + 1}`);
    const { posts: newPosts, hasMore: more } = await res.json();
    setPosts((p) => [...p, ...newPosts]);
    setPage((p) => p + 1);
    setHasMore(more);
    setLoading(false);
  }

  function toggleLike(id: number) {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
    setPosts((p) => p.map((post) => post.id === id ? { ...post, likes: post.likes + (liked.has(id) ? -1 : 1) } : post));
  }

  return (
    <div className="feed">
      <h1>فید</h1>
      {posts.map((p) => (
        <div key={p.id} className="post">
          <div className="header">
            <div className="avatar">{p.avatar}</div>
            <div>
              <div className="author">{p.author}</div>
              <div className="time">{p.time}</div>
            </div>
          </div>
          <div className="content">{p.content}</div>
          <div className="actions">
            <button className={liked.has(p.id) ? "liked" : ""} onClick={() => toggleLike(p.id)}>
              {liked.has(p.id) ? "❤️" : "🤍"} {p.likes}
            </button>
            <button>💬 کامنت</button>
            <button>↗ اشتراک</button>
          </div>
        </div>
      ))}
      {hasMore && (
        <button className="load-more" onClick={loadMore} disabled={loading}>
          {loading ? "..." : "بارگذاری بیشتر"}
        </button>
      )}
    </div>
  );
}

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import type { Post, Comment } from "@/lib/social";

const LIKED_KEY = "feed-liked";
const BOOKMARK_KEY = "feed-bookmarks";

export function Feed({ initialPosts }: { initialPosts: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [liked, setLiked] = useState<number[]>([]);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [openComments, setOpenComments] = useState<number | null>(null);
  const [newComment, setNewComment] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    try {
      setLiked(JSON.parse(localStorage.getItem(LIKED_KEY) ?? "[]"));
      setBookmarks(JSON.parse(localStorage.getItem(BOOKMARK_KEY) ?? "[]"));
    } catch {}
  }, []);

  useEffect(() => { localStorage.setItem(LIKED_KEY, JSON.stringify(liked)); }, [liked]);
  useEffect(() => { localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bookmarks)); }, [bookmarks]);

  const loadMore = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    const res = await fetch(`/api/posts?offset=${posts.length}&limit=5`);
    const data = await res.json();
    setPosts((p) => [...p, ...data.posts]);
    setHasMore(data.hasMore);
    setLoading(false);
  }, [posts.length, loading]);

  const sentinelRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasMore) loadMore();
    });
    if (node) observerRef.current.observe(node);
  }, [hasMore, loadMore]);

  function toggleLike(id: number) {
    setLiked((p) => {
      const isLiked = p.includes(id);
      setPosts((prev) => prev.map((post) =>
        post.id === id ? { ...post, likes: post.likes + (isLiked ? -1 : 1), liked: !isLiked } : post
      ));
      return isLiked ? p.filter((x) => x !== id) : [...p, id];
    });
  }

  function toggleBookmark(id: number) {
    setBookmarks((p) => p.includes(id) ? p.filter((x) => x !== id) : [...p, id]);
  }

  function addComment(postId: number) {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: Date.now(), author: "شما", avatar: "https://i.pravatar.cc/100?img=8",
      text: newComment, time: "همین حالا", likes: 0,
    };
    setPosts((p) => p.map((post) =>
      post.id === postId ? { ...post, comments: [...post.comments, comment] } : post
    ));
    setNewComment("");
  }

  return (
    <div className="feed">
      {posts.map((post) => {
        const isLiked = liked.includes(post.id);
        const isBookmarked = bookmarks.includes(post.id);
        return (
          <article key={post.id} className="post">
            <div className="post-head">
              <img src={post.avatar} alt={post.author} />
              <div>
                <strong>{post.author}</strong>
                <span className="time">{post.time}</span>
              </div>
            </div>
            <p className="post-text">{post.text}</p>
            {post.image && <img src={post.image} alt="" className="post-img" />}

            <div className="actions">
              <button className={isLiked ? "liked" : ""} onClick={() => toggleLike(post.id)}>
                {isLiked ? "❤️" : "🤍"} {post.likes}
              </button>
              <button onClick={() => setOpenComments(openComments === post.id ? null : post.id)}>
                💬 {post.comments.length}
              </button>
              <button>↗️ {post.shares}</button>
              <button className={isBookmarked ? "bookmarked" : ""} onClick={() => toggleBookmark(post.id)}>
                {isBookmarked ? "🔖" : "📑"}
              </button>
            </div>

            {openComments === post.id && (
              <div className="comments">
                {post.comments.map((c) => (
                  <div key={c.id} className="comment">
                    <img src={c.avatar} alt="" />
                    <div>
                      <strong>{c.author}</strong>
                      <p>{c.text}</p>
                      <span className="time">{c.time} • {c.likes} لایک</span>
                    </div>
                  </div>
                ))}
                <div className="comment-form">
                  <input
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addComment(post.id)}
                    placeholder="نظر بنویسید..."
                  />
                  <button onClick={() => addComment(post.id)}>ارسال</button>
                </div>
              </div>
            )}
          </article>
        );
      })}

      <div ref={sentinelRef} className="sentinel" />
      {loading && <p className="loading">در حال بارگذاری...</p>}
      {!hasMore && posts.length > initialPosts.length && <p className="end">— پایان —</p>}
    </div>
  );
}

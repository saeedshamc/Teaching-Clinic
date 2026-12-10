// lib/posts.ts — mock data (در پروژه واقعی از DB می‌آید)
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
}

export const posts: Post[] = [
  { slug: "hello-world", title: "Hello World", excerpt: "First post" },
  { slug: "nextjs-tips", title: "Next.js Tips", excerpt: "Best practices" },
  { slug: "react-hooks", title: "React Hooks", excerpt: "useState, useEffect" },
];

export async function getPosts(): Promise<Post[]> {
  // شبیه‌سازی fetch — در واقعی await db.query(...)
  return posts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return posts.find(p => p.slug === slug);
}

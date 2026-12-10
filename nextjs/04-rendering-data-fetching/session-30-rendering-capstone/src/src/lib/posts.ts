// lib/posts.ts
export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
}

export const posts: Post[] = [
  { slug: "hello-world", title: "Hello World", excerpt: "Getting started", content: "Welcome to the blog!", author: "Ali", date: "2024-01-01" },
  { slug: "nextjs-tips", title: "Next.js Tips", excerpt: "Best practices", content: "Use Server Components...", author: "Sara", date: "2024-01-15" },
  { slug: "react-hooks", title: "React Hooks", excerpt: "useState, useEffect", content: "Hooks changed everything...", author: "Reza", date: "2024-02-01" },
];

export async function getPosts(): Promise<Post[]> {
  return posts;
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return posts.find(p => p.slug === slug);
}

export async function getComments(postSlug: string) {
  await new Promise(r => setTimeout(r, 800)); // simulate slow
  return [
    { id: 1, author: "User1", text: "Great post!" },
    { id: 2, author: "User2", text: "Thanks for sharing" },
  ];
}

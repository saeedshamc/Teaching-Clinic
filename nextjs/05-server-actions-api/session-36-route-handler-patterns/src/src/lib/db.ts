// lib/db.ts
export interface Post {
  id: number;
  title: string;
  content: string;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

const posts: Post[] = [
  { id: 1, title: "Post 1", content: "Content 1", status: "published", createdAt: "2024-01-01", updatedAt: "2024-01-01" },
  { id: 2, title: "Post 2", content: "Content 2", status: "draft", createdAt: "2024-01-02", updatedAt: "2024-01-02" },
];

export async function getPosts() { return posts; }
export async function getPost(id: number) { return posts.find(p => p.id === id); }
export async function createPost(data: Partial<Post>) {
  const post = { id: Date.now(), status: "draft" as const, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), ...data } as Post;
  posts.push(post);
  return post;
}
export async function updatePost(id: number, data: Partial<Post>) {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return null;
  posts[index] = { ...posts[index], ...data, updatedAt: new Date().toISOString() };
  return posts[index];
}
export async function deletePost(id: number) {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

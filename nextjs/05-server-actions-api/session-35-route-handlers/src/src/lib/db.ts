// lib/db.ts — mock database
export interface Post {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

const posts: Post[] = [
  { id: 1, title: "Hello", content: "World", createdAt: new Date().toISOString() },
  { id: 2, title: "Next.js", content: "Tips", createdAt: new Date().toISOString() },
];

export async function getPosts() { return posts; }
export async function getPost(id: number) { return posts.find(p => p.id === id); }
export async function createPost(data: { title: string; content: string }) {
  const post = { id: Date.now(), ...data, createdAt: new Date().toISOString() };
  posts.push(post);
  return post;
}
export async function updatePost(id: number, data: Partial<Post>) {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return null;
  posts[index] = { ...posts[index], ...data };
  return posts[index];
}
export async function deletePost(id: number) {
  const index = posts.findIndex(p => p.id === id);
  if (index === -1) return false;
  posts.splice(index, 1);
  return true;
}

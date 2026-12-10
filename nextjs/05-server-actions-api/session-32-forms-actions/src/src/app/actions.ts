"use server";

const posts: { id: number; title: string; content: string }[] = [];

export interface FormState {
  error?: string;
  success?: boolean;
  post?: { id: number; title: string };
}

export async function createPost(prevState: FormState, formData: FormData): Promise<FormState> {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title?.trim()) return { error: "Title is required" };
  if (title.length > 200) return { error: "Title too long (max 200)" };

  const post = { id: posts.length + 1, title, content };
  posts.push(post);
  return { success: true, post };
}

export async function getPosts() {
  return posts;
}

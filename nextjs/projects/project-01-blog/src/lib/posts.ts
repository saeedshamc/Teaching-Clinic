import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkHtml from "remark-html";

const CONTENT_DIR = path.join(process.cwd(), "src/content");

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  category: string;
  tags: string[];
  readingTime: number; // minutes
  content: string; // HTML
}

function readingTime(markdown: string): number {
  const words = markdown.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export async function getPosts(): Promise<Post[]> {
  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));
  const posts = await Promise.all(
    files.map(async (file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const html = (await remark().use(remarkHtml).process(content)).toString();
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        date: data.date,
        excerpt: data.excerpt ?? "",
        category: data.category ?? "عمومی",
        tags: data.tags ?? [],
        readingTime: readingTime(content),
        content: html,
      };
    })
  );
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | undefined> {
  return (await getPosts()).find((p) => p.slug === slug);
}

export async function getCategories(): Promise<string[]> {
  const posts = await getPosts();
  return [...new Set(posts.map((p) => p.category))];
}

export async function getPostsByCategory(category: string): Promise<Post[]> {
  const posts = await getPosts();
  return posts.filter((p) => p.category === category);
}

export async function searchPosts(query: string): Promise<Post[]> {
  const q = query.toLowerCase();
  const posts = await getPosts();
  return posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  );
}

export async function getRelatedPosts(post: Post, count = 3): Promise<Post[]> {
  const posts = await getPosts();
  return posts
    .filter((p) => p.slug !== post.slug)
    .map((p) => ({
      post: p,
      score: p.category === post.category ? 2 : 0 + p.tags.filter((t) => post.tags.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((x) => x.post);
}

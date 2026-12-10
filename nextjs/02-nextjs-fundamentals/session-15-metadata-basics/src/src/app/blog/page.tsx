import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Latest posts",
};

export default function Blog() {
  return <main><h1>Blog</h1></main>;
}

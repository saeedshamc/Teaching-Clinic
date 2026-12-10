import Link from "next/link";

export default function BlogIndex() {
  return (
    <main>
      <h1>Blog</h1>
      <Link href="/blog/hello">Hello Post</Link>
    </main>
  );
}

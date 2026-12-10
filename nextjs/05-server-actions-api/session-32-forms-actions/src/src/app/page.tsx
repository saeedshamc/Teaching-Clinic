import { getPosts } from "@/app/actions";
import { PostForm } from "@/components/PostForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Create Post</h1>
      <PostForm />
      <h2>Posts ({posts.length})</h2>
      <ul>
        {posts.map(p => (
          <li key={p.id}>
            <strong>{p.title}</strong> — {p.content.slice(0, 50)}...
          </li>
        ))}
      </ul>
    </main>
  );
}

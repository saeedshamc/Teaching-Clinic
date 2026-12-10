import { getPosts } from "@/app/actions";
import { PostForm } from "@/components/PostForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Posts</h1>
      <PostForm />
      <ul>
        {posts.map((p: any) => (
          <li key={p.id}>
            <strong>{p.title}</strong> {p.published && "✓"}
          </li>
        ))}
      </ul>
    </main>
  );
}

import { getPosts } from "@/lib/api";

export default async function Home() {
  const posts = await getPosts().catch(() => []);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Posts from API</h1>
      <div className="grid gap-4">
        {posts.map((post: any) => (
          <article key={post.id} className="p-4 bg-white rounded-xl border">
            <h2 className="text-xl font-bold">{post.title}</h2>
            <p className="text-gray-600 mt-2">{post.content?.slice(0, 100)}...</p>
          </article>
        ))}
        {posts.length === 0 && <p className="text-gray-500">No posts or API offline.</p>}
      </div>
    </main>
  );
}

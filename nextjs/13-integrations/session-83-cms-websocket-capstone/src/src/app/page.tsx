import { LiveClock } from "@/components/LiveClock";
import { getPosts } from "@/lib/cms";

export default async function Home() {
  const posts = await getPosts().catch(() => []);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Integrations</h1>
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Live Clock (SSE)</h2>
        <LiveClock />
      </div>
      <div>
        <h2 className="text-xl font-semibold mb-2">CMS Posts</h2>
        <ul className="space-y-2">
          {posts.map((p: any) => (
            <li key={p._id} className="p-3 bg-white rounded border">{p.title}</li>
          ))}
          {posts.length === 0 && <p className="text-gray-500">No posts or CMS not configured.</p>}
        </ul>
      </div>
    </main>
  );
}

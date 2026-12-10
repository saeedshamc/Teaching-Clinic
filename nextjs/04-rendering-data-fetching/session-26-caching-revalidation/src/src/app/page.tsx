import { getPosts, getConfig } from "@/lib/data";

export default async function Home() {
  const [posts, config] = await Promise.all([getPosts(), getConfig()]);
  return (
    <main>
      <h1>Cached Data</h1>
      <p>Posts: {posts.length} (cached 1h)</p>
      <p>Config: {JSON.stringify(config).slice(0, 50)}...</p>
    </main>
  );
}

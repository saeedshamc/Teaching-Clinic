export default function Home() {
  return (
    <main>
      <h1>REST API</h1>
      <p><code>GET /api/posts?page=1&limit=10&status=published&sort=createdAt&order=desc</code></p>
      <p><code>POST /api/posts</code> — create</p>
      <p><code>GET/PUT/PATCH/DELETE /api/posts/[id]</code></p>
    </main>
  );
}

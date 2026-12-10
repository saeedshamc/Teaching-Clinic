// app/posts/page.tsx — migrated from pages/posts/index.tsx
async function getPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5", {
    next: { revalidate: 60 },
  });
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Posts (App Router)</h1>
      <ul className="space-y-2">
        {posts.map((p: any) => (
          <li key={p.id} className="p-3 bg-white rounded border">{p.title}</li>
        ))}
      </ul>
    </main>
  );
}

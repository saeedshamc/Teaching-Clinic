export async function getServerSideProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  const posts = await res.json();
  return { props: { posts } };
}

export default function Posts({ posts }: { posts: any[] }) {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Posts (SSR)</h1>
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className="p-3 bg-white rounded border">{p.title}</li>
        ))}
      </ul>
    </main>
  );
}

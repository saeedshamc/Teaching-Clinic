import { getPosts } from "@/lib/posts";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const posts = await getPosts();
  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(q.toLowerCase()) ||
    p.excerpt.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <main style={{ padding: "1rem" }}>
      <h1>Search: {q || "(all)"}</h1>
      {filtered.length === 0 ? (
        <p>No results</p>
      ) : (
        <ul>
          {filtered.map(p => <li key={p.slug}>{p.title}</li>)}
        </ul>
      )}
    </main>
  );
}

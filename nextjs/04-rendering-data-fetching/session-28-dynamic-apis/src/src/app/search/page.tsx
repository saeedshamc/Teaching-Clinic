export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { q = "", page = "1" } = await searchParams;
  return (
    <main>
      <h1>Search Results</h1>
      <p>Query: <strong>{q || "(none)"}</strong></p>
      <p>Page: {page}</p>
      <p>URL: /search?q={q}&page={page}</p>
    </main>
  );
}

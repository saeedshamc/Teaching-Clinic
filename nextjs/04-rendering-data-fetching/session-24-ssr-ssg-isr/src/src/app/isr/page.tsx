// ISR — revalidate every hour
export const revalidate = 3600;

async function getPosts() {
  // در واقعی: fetch از CMS یا DB
  return [
    { id: 1, title: "Post 1" },
    { id: 2, title: "Post 2" },
  ];
}

export default async function ISRPage() {
  const posts = await getPosts();
  return (
    <main>
      <h1>ISR — regenerated hourly</h1>
      <ul>{posts.map(p => <li key={p.id}>{p.title}</li>)}</ul>
      <p>Generated: {new Date().toISOString()}</p>
    </main>
  );
}

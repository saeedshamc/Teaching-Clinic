import dynamic from "next/dynamic";

const Heavy = dynamic(() => import("@/components/Heavy"), { ssr: false });

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    next: { revalidate: 60 },
  });
  return res.json();
}

export default async function Home() {
  const posts = await getData();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Optimized Page</h1>
      <Heavy />
      <ul className="mt-8 space-y-2">
        {posts.slice(0, 5).map((p: any) => (
          <li key={p.id} className="p-3 bg-white rounded border">{p.title}</li>
        ))}
      </ul>
    </main>
  );
}

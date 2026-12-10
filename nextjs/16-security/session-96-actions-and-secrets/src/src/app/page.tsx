import NewPostForm from "./form";

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-4">Secure Form (Zod validation)</h1>
      <NewPostForm />
    </main>
  );
}

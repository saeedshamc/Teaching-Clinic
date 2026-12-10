import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();
  const role = (session?.user as any)?.role;

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Home</h1>
      <p>Role: {role || "guest"}</p>
      {role === "admin" && <a href="/admin" className="text-blue-600">Admin Panel</a>}
    </main>
  );
}

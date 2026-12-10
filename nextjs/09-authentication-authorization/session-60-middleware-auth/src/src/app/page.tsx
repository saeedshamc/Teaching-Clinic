import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Home</h1>
      {session ? (
        <p>Logged in — <a href="/dashboard" className="text-blue-600">Dashboard</a></p>
      ) : (
        <p><a href="/login" className="text-blue-600">Login</a> to access dashboard</p>
      )}
    </main>
  );
}

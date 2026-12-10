import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome, {session?.user?.name || session?.user?.email}</p>
    </main>
  );
}

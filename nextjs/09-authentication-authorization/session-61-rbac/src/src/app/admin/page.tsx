import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await auth();
  if (!session) redirect("/login");
  if ((session.user as any)?.role !== "admin") {
    return <main className="p-8"><h1>Access Denied</h1><p>Admin only.</p></main>;
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <p>Welcome, {session.user?.name} — you have admin access.</p>
      <button className="mt-4 px-4 py-2 bg-red-600 text-white rounded">Delete User</button>
    </main>
  );
}

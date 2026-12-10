import { auth } from "@/auth";

export default async function ProfilePage() {
  const session = await auth();
  if (!session) return <p>Please login</p>;

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <div className="p-4 bg-gray-50 rounded-xl space-y-2">
        <p><strong>Email:</strong> {session.user?.email}</p>
        <p><strong>Name:</strong> {session.user?.name}</p>
        <p><strong>Role:</strong> {(session.user as any)?.role}</p>
      </div>
    </main>
  );
}

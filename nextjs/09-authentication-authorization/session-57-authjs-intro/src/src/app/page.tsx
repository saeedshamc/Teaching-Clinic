import { auth } from "@/auth";
import Link from "next/link";

export default async function Home() {
  const session = await auth();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Auth.js Demo</h1>
      {session ? (
        <div className="p-4 bg-green-50 rounded-xl">
          <p>Logged in as {session.user?.email}</p>
          <Link href="/profile" className="text-blue-600">Profile</Link>
        </div>
      ) : (
        <div className="p-4 bg-gray-50 rounded-xl">
          <p>Not logged in</p>
          <Link href="/login" className="text-blue-600">Login</Link>
        </div>
      )}
    </main>
  );
}

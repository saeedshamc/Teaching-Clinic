import { auth } from "@/auth";
import { createPost, getPosts, deletePost } from "../actions";
import { signOut } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();
  const posts = await getPosts();
  const isAdmin = (session?.user as any)?.role === "admin";

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-4 items-center">
          <span>{session?.user?.email} ({(session?.user as any)?.role})</span>
          <form action={async () => { "use server"; await signOut(); }}>
            <button className="text-red-500">Logout</button>
          </form>
        </div>
      </div>
      <form action={createPost} className="flex gap-2 mb-6">
        <input name="title" placeholder="New post..." className="flex-1 border rounded px-3 py-2" />
        <button className="bg-blue-600 text-white rounded px-4 py-2">Post</button>
      </form>
      <ul className="space-y-2">
        {posts.map((p) => (
          <li key={p.id} className="flex justify-between p-3 bg-white rounded border">
            <span>{p.title} <small className="text-gray-400">by {p.author}</small></span>
            {isAdmin && (
              <form action={deletePost.bind(null, p.id)}>
                <button className="text-red-500">×</button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}

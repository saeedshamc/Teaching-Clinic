import prisma from "@/lib/prisma";

export default async function Home() {
  const users = await prisma.user.findMany({
    include: { posts: true },
    orderBy: { name: "asc" },
  });

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-8">Users & Posts</h1>
      <div className="space-y-6">
        {users.map((user) => (
          <div key={user.id} className="p-6 bg-white rounded-xl border">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-gray-500">{user.email}</p>
            <ul className="mt-3 space-y-1">
              {user.posts.map((post) => (
                <li key={post.id} className="text-sm">
                  📝 {post.title} {post.published ? "(published)" : "(draft)"}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </main>
  );
}

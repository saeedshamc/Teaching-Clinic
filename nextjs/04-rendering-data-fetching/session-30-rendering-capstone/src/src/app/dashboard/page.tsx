import { cookies } from "next/headers";
import { getPosts } from "@/lib/posts";

export const dynamic = "force-dynamic"; // SSR — personalized

export default async function Dashboard() {
  const cookieStore = await cookies();
  const user = cookieStore.get("user")?.value || "Guest";
  const posts = await getPosts();

  return (
    <main style={{ padding: "1rem" }}>
      <h1>Dashboard — {user}</h1>
      <p>Total posts: {posts.length}</p>
      <p>Your stats: {Math.floor(Math.random() * 100)} views today</p>
    </main>
  );
}

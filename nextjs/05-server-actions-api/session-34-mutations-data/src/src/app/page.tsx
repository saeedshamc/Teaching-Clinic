import { getPosts } from "@/app/actions";
import { PostManager } from "@/components/PostManager";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Post Manager</h1>
      <PostManager initialPosts={posts} />
    </main>
  );
}

import { getUserWithPostsSequential, getUserWithPostsParallel, getPosts } from "@/lib/api";

export default async function Home() {
  const start = Date.now();

  // Sequential — ~200ms
  const seq = await getUserWithPostsSequential(1);
  const seqTime = Date.now() - start;

  const start2 = Date.now();
  // Parallel — ~100ms
  const par = await getUserWithPostsParallel(1);
  const parTime = Date.now() - start2;

  const posts = await getPosts();

  return (
    <main>
      <h1>Fetching Patterns</h1>
      <p>Sequential: {seqTime}ms</p>
      <p>Parallel: {parTime}ms</p>
      <p>Posts: {posts.length}</p>
    </main>
  );
}

import { getPosts } from "@/app/actions";
import { SecureForm } from "@/components/SecureForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getPosts();
  return (
    <main>
      <h1>Secure Posts</h1>
      <SecureForm />
      <ul>{posts.map((p: any) => <li key={p.id}>{p.title}</li>)}</ul>
    </main>
  );
}

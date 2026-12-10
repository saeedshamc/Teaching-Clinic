import { notFound } from "next/navigation";

const posts = ["hello", "world"];

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!posts.includes(slug)) notFound();
  return <h1>Post: {slug}</h1>;
}

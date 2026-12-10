export default async function Shop({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return <h1>Shop: {slug ? slug.join("/") : "all"}</h1>;
}

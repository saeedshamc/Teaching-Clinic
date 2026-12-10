export default async function Product({
  params,
}: {
  params: Promise<{ category: string; product: string }>;
}) {
  const { category, product } = await params;
  return <h1>{category} / {product}</h1>;
}

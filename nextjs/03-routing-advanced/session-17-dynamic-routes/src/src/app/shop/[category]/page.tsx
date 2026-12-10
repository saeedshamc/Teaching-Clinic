export default async function ShopCategory({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  return <h1>Category: {category}</h1>;
}

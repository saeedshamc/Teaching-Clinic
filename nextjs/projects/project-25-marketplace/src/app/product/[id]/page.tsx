import { notFound } from "next/navigation";
import Link from "next/link";
import { getProduct } from "@/lib/marketplace";
import { ProductClient } from "./client";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(Number(id));
  if (!product) notFound();

  return (
    <main className="container">
      <Link href="/" className="back">→ فروشگاه</Link>
      <ProductClient product={product} />
    </main>
  );
}

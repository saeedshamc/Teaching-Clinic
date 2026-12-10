import { getDocPage, getDocPages } from "@/lib/docs";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  const pages = await getDocPages();
  return pages.map((p) => ({ slug: p.slug }));
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = await getDocPage(slug);
  if (!page) notFound();

  return (
    <article>
      <h1>{page.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: page.content }} />
    </article>
  );
}

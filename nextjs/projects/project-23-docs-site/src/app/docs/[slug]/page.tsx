import { notFound } from "next/navigation";
import Link from "next/link";
import { getPage, getAdjacentPages } from "@/lib/docs";
import { Markdown } from "./markdown";
import { Toc } from "./toc";
import { CopyButtons } from "./copy-buttons";

export const dynamic = "force-dynamic";

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPage(slug);
  if (!page) notFound();

  const { prev, next } = getAdjacentPages(slug);
  const headings = page.content.split("\n").filter((l) => l.startsWith("## ")).map((l) => l.replace("## ", ""));

  return (
    <div className="doc-page">
      <div className="doc-main">
        <h1>{page.title}</h1>
        <span className="cat">{page.category}</span>
        <Markdown content={page.content} />
        <CopyButtons />
        <div className="prev-next">
          {prev ? <Link href={`/docs/${prev.slug}`} className="prev">← {prev.title}</Link> : <span />}
          {next ? <Link href={`/docs/${next.slug}`} className="next">{next.title} →</Link> : <span />}
        </div>
      </div>
      <aside className="toc">
        <h4>در این صفحه</h4>
        <Toc headings={headings} />
      </aside>
    </div>
  );
}

import Link from "next/link";
import { getDocPages, sections } from "@/lib/docs";

export default async function DocsLayout({ children }: { children: React.ReactNode }) {
  const pages = await getDocPages();

  return (
    <div className="docs">
      <aside className="sidebar">
        <h2>📚 مستندات</h2>
        <input className="search" placeholder="جستجو..." />
        {sections.map((s) => (
          <div key={s} className="section">
            <div className="section-title">{s}</div>
            {pages.filter((p) => p.section === s).map((p) => (
              <Link key={p.slug} href={`/docs/${p.slug}`}>{p.title}</Link>
            ))}
          </div>
        ))}
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}

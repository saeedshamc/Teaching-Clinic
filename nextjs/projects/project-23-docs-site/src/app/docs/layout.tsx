import Link from "next/link";
import { sections } from "@/lib/docs";
import { SearchBox } from "./search";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs-layout">
      <aside className="sidebar">
        <Link href="/" className="logo">📚 Docs</Link>
        <SearchBox />
        <nav>
          {sections.map((section) => (
            <div key={section.title} className="section">
              <h3>{section.title}</h3>
              {section.pages.map((page) => (
                <Link key={page.slug} href={`/docs/${page.slug}`}>{page.title}</Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}

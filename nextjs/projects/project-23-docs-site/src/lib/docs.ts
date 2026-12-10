export interface DocPage {
  slug: string;
  title: string;
  section: string;
  content: string; // HTML یا markdown ساده
}

export const docPages: DocPage[] = [
  {
    slug: "intro", title: "شروع", section: "راهنما",
    content: `
      <h2>به مستندات خوش آمدید</h2>
      <p>این پروژه با Next.js 15 ساخته شده و از App Router استفاده می‌کند.</p>
      <h2>پیش‌نیازها</h2>
      <ul><li>Node.js 20+</li><li>آشنایی با React</li></ul>
    `,
  },
  {
    slug: "routing", title: "Routing", section: "مفاهیم",
    content: `
      <h2>File-based Routing</h2>
      <p>در App Router، هر پوشه یک route است. فایل <code>page.tsx</code> صفحه را رندر می‌کند.</p>
      <pre><code>app/
├── page.tsx        → /
├── about/page.tsx  → /about
└── blog/[id]/page.tsx → /blog/:id</code></pre>
    `,
  },
  {
    slug: "server-components", title: "Server Components", section: "مفاهیم",
    content: `
      <h2>Server Components</h2>
      <p>به‌صورت پیش‌فرض، کامپوننت‌ها Server Component هستند و روی سرور اجرا می‌شوند.</p>
      <pre><code>export default async function Page() {
  const data = await fetch("/api/data");
  return &lt;div&gt;{data}&lt;/div&gt;
}</code></pre>
    `,
  },
  {
    slug: "deploy", title: "Deploy", section: "راهنما",
    content: `
      <h2>Deploy روی Vercel</h2>
      <p>ساده‌ترین راه: ریپو را به GitHub push کنید و Vercel آن را import کند.</p>
      <pre><code>npm run build
vercel deploy</code></pre>
    `,
  },
];

export const sections = [...new Set(docPages.map((d) => d.section))];
export async function getDocPages(): Promise<DocPage[]> { return docPages; }
export async function getDocPage(slug: string): Promise<DocPage | undefined> { return docPages.find((d) => d.slug === slug); }

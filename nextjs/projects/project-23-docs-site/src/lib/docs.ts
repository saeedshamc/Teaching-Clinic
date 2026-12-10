export interface DocPage {
  slug: string;
  title: string;
  category: string;
  content: string; // markdown-like
}

export interface DocSection {
  title: string;
  pages: DocPage[];
}

export const sections: DocSection[] = [
  {
    title: "شروع",
    pages: [
      {
        slug: "getting-started", title: "شروع سریع",
        category: "شروع",
        content: `## نصب
برای شروع، Node.js 18+ نصب کنید:

\`\`\`bash
npm install -g create-next-app
\`\`\`

## ساخت پروژه
\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## اولین صفحه
فایل \`app/page.tsx\` را ویرایش کنید:

\`\`\`tsx
export default function Home() {
  return <h1>سلام دنیا!</h1>
}
\`\`\`

## ساختار پروژه
- \`app/\` — صفحات و layoutها
- \`components/\` — کامپوننت‌ها
- \`lib/\` — توابع کمکی`,
      },
      {
        slug: "project-structure", title: "ساختار پروژه",
        category: "شروع",
        content: `## پوشه‌های اصلی

### app/
همهٔ صفحات و routeها اینجا هستند. هر پوشه = یک route.

### components/
کامپوننت‌های React قابل استفادهٔ مجدد.

### lib/
توابع utility و helperها.

### public/
فایل‌های static (عکس، font و...)

## Naming conventions
- از kebab-case برای routeها استفاده کنید
- کامپوننت‌ها PascalCase
- فایل‌های utility camelCase`,
      },
    ],
  },
  {
    title: "مفاهیم",
    pages: [
      {
        slug: "routing", title: "Routing",
        category: "مفاهیم",
        content: `## File-based Routing
هر پوشه در \`app/\` یک route می‌سازد:

\`\`\`
app/
├── page.tsx          → /
├── about/
│   └── page.tsx      → /about
└── blog/
    └── [slug]/
        └── page.tsx  → /blog/:slug
\`\`\`

## Dynamic Routes
از \`[param]\` برای پارامتر پویا استفاده کنید:

\`\`\`tsx
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <h1>{slug}</h1>
}
\`\`\`

## Link
به‌جای \`<a>\` از \`<Link>\` استفاده کنید:

\`\`\`tsx
import Link from 'next/link'
<Link href="/about">درباره</Link>
\`\`\``,
      },
      {
        slug: "server-components", title: "Server Components",
        category: "مفاهیم",
        content: `## پیش‌فرض Server
در App Router همهٔ کامپوننت‌ها Server Component هستند.

## قابلیت‌ها
- دسترسی مستقیم به database
- خواندن فایل‌ها
- استفاده از secret keys

## محدودیت‌ها
- نمی‌توانید از useState/useEffect استفاده کنید
- event handler ندارند

## Client Component
برای interactivity، \`"use client"\` اضافه کنید:

\`\`\`tsx
"use client"

export default function Counter() {
  const [count, setCount] = useState(0)
  return <button onClick={() => setCount(c => c + 1)}>{count}</button>
}
\`\`\``,
      },
      {
        slug: "data-fetching", title: "Data Fetching",
        category: "مفاهیم",
        content: `## fetch در Server Component
\`\`\`tsx
async function Page() {
  const res = await fetch('https://api.example.com/posts', {
    next: { revalidate: 60 } // ISR: هر 60 ثانیه
  })
  const posts = await res.json()
  return <PostList posts={posts} />
}
\`\`\`

## Revalidation
- \`revalidate: 60\` — ISR هر 60 ثانیه
- \`cache: 'no-store'\` — بدون cache (dynamic)
- \`next: { tags: ['posts'] }\` — tag-based revalidation

## Server Actions
برای mutations از Server Actions استفاده کنید:

\`\`\`tsx
"use server"

export async function createPost(formData: FormData) {
  // insert into database
}
\`\`\``,
      },
    ],
  },
  {
    title: "پیشرفته",
    pages: [
      {
        slug: "middleware", title: "Middleware",
        category: "پیشرفته",
        content: `## Middleware چیست؟
کدهایی که قبل از رسیدن request به route اجرا می‌شوند.

## مثال: Auth
\`\`\`ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*'],
}
\`\`\`

## Matcher
فقط routeهای مشخص را intercept کنید.`,
      },
      {
        slug: "deployment", title: "استقرار",
        category: "پیشرفته",
        content: `## Vercel
ساده‌ترین راه استقرار Next.js:

1. ریپو را در GitHub push کنید
2. به vercel.com بروید و import کنید
3. Deploy!

## Docker
برای self-hosting:

\`\`\`dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
CMD ["npm", "start"]
\`\`\`

## Environment Variables
از \`.env.local\` برای local و Vercel Dashboard برای production استفاده کنید.`,
      },
    ],
  },
];

export function getAllPages(): DocPage[] {
  return sections.flatMap((s) => s.pages);
}

export function getPage(slug: string): DocPage | undefined {
  return getAllPages().find((p) => p.slug === slug);
}

export function getAdjacentPages(slug: string) {
  const all = getAllPages();
  const idx = all.findIndex((p) => p.slug === slug);
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}

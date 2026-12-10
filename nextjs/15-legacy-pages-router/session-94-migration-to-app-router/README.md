# جلسه ۹۴ — مهاجرت از Pages Router به App Router

## اهداف یادگیری
- Pages Router را به App Router migrate کنید.
- getServerSideProps/getStaticProps را به async components تبدیل کنید.
- API Routes را به Route Handlers تبدیل کنید.

## پیش‌نیازها
- جلسه ۹۳

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### Migration Map
| Pages Router | App Router |
|---|---|
| `pages/index.tsx` | `app/page.tsx` |
| `pages/about.tsx` | `app/about/page.tsx` |
| `pages/posts/[id].tsx` | `app/posts/[id]/page.tsx` |
| `pages/api/users.ts` | `app/api/users/route.ts` |
| `_app.tsx` | `app/layout.tsx` |
| `_document.tsx` | `app/layout.tsx` |
| `getServerSideProps` | async component + fetch |
| `getStaticProps` | `fetch` با `revalidate` |
| `next/router` | `next/navigation` |
| `next/head` | Metadata API |

### مثال Migration
```tsx
// Before (Pages)
export async function getServerSideProps() {
  const posts = await fetchPosts();
  return { props: { posts } };
}
export default function Page({ posts }) { ... }

// After (App)
export default async function Page() {
  const posts = await fetchPosts();
  return <div>{posts.map(...)}</div>;
}
```

### نکات
- App Router را می‌توان در کنار Pages Router استفاده کرد
- تدریجی migrate کنید — page به page
- `next.config.ts` برای redirects قدیمی

## کد جلسه
`src/` — migration examples.

## جمع‌بندی
Migration = gradual — App Router بهترین انتخاب برای پروژه‌های جدید.

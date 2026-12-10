# پاسخ تمرین‌ها — جلسه ۱۵

## آسان
۱. `export const metadata = { title: "Page", description: "..." };`
۲. پیشوند/پسوند خودکار به title صفحات داخلی — "Page | My App".

## متوسط
۳. در `src/app/blog/[slug]/page.tsx` — `export async function generateMetadata({ params })` با await params.
۴. `openGraph: { images: [{ url: "/og.png", width: 1200, height: 630 }] }`.

## سخت
۵. `generateMetadata({ searchParams })` هم Promise است — `const { q } = await searchParams`.
۶. `export const metadata = { robots: { index: false, follow: false } };` یا `robots.txt` در app/.

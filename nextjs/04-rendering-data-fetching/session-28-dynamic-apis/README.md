# جلسه ۲۸ — Dynamic APIs و Request-time Rendering

## اهداف یادگیری
- `cookies()`, `headers()`, `searchParams` را در Server Components استفاده کنید.
- این APIها صفحه را dynamic می‌کنند را بفهمید.
- `connection()` برای explicit dynamic را بشناسید.
- cache behavior با dynamic APIs را درک کنید.

## پیش‌نیازها
- جلسه ۲۷

## مدت زمان پیشنهادی
۷۵ دقیقه

## توضیح تئوری

### Dynamic APIs — request-time
```tsx
import { cookies, headers } from "next/headers";

export default async function Page() {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value;

  const headerList = await headers();
  const userAgent = headerList.get("user-agent");

  return <div>Theme: {theme} | UA: {userAgent}</div>;
}
```

### searchParams — query string
```tsx
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { q = "", page = "1" } = await searchParams;
  return <div>Search: {q} — Page {page}</div>;
}
```

### این APIها چه می‌کنند؟
وقتی از `cookies()`, `headers()`, یا `searchParams` استفاده می‌کنید، Next می‌فهمد صفحه **dynamic** است — نمی‌تواند static prerender شود.

### connection() — explicit dynamic
```tsx
import { connection } from "next/server";

export default async function Page() {
  await connection(); // صریحاً dynamic
  const data = await getRandomData();
  return <div>{data}</div>;
}
```

### draftMode — preview
```tsx
import { draftMode } from "next/headers";

export default async function Page() {
  const { isEnabled } = await draftMode();
  if (isEnabled) return <PreviewMode />;
  return <PublishedMode />;
}
```

## کد جلسه
`src/` — صفحات با dynamic APIs.

## جمع‌بندی
Dynamic APIs = request-time rendering. جلسهٔ بعد PPR.

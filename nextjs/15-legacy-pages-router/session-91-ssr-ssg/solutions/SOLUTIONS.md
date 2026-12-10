# پاسخ تمرین‌ها — جلسه ۹۱

## آسان
۱. SSR — هر request server-side render با fresh data.
۲. SSG — build time static HTML با ISR revalidate.

## متوسط
۳. `paths: [{params: {id: "1"}}]` + `fallback: "blocking"`.
۴. `fallback: true` = loading state، `blocking` = wait for build، `false` = 404.

## سخت
۵. `revalidate: 60` — هر ۶۰ ثانیه rebuild.
۶. `async function Page({params})` + `fetch` با `revalidate`.

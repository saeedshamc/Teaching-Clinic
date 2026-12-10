# پاسخ تمرین‌ها — جلسه ۵

## آسان
۱. `const data = await (await fetch(url)).json();`
۲. `.then` callback chain است؛ `await` خطی و خواناتر — در Server Components مستقیماً استفاده می‌شود.

## متوسط
۳. `const [a, b] = await Promise.all([fetch(u1).then(r=>r.json()), fetch(u2).then(r=>r.json())]);`
۴. `if (!res.ok) throw new Error(...)` داخل try، یا `res.json()` را چک کنید.

## سخت
۵. ```js
async function retry(fn, retries = 3, delay = 1000) {
  for (let i = 0; i < retries; i++) {
    try { return await fn(); }
    catch (e) { if (i === retries - 1) throw e; await new Promise(r => setTimeout(r, delay * 2 ** i)); }
  }
}
```
۶. `Promise.allSettled` حتی اگر یکی fail شود بقیه را resolve می‌کند — برای نتایج مستقل مناسب است.

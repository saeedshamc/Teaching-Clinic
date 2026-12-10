# پاسخ تمرین‌ها — جلسه ۴

## آسان
۱. `const multiply = (a, b) => a * b;`
۲. `const { name, age } = users[0];`

## متوسط
۳. `users.filter(u => u.active).map(u => u.name)`
۴. `0 ?? "x"` → `0` (چون 0 nullish نیست)؛ `0 || "x"` → `"x"` (چون 0 falsy است). برای fallback فقط روی null/undefined از `??` استفاده کنید.

## سخت
۵. `arr.reduce((acc, x) => { (acc[x.key] = acc[x.key] || []).push(x); return acc; }, {})`
۶. `{ ...obj }` shallow است — آبجکت‌های تودرتو share می‌شوند. برای deep clone: `structuredClone(obj)` یا `JSON.parse(JSON.stringify(obj))` (functions و Date را از دست می‌دهد).

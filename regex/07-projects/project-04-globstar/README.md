# پروژهٔ ۰۴ — تبدیل glob به regex

این ابزار قاعدهٔ فایل (glob) را به regex تبدیل می‌کند. قاعده‌ها مثل `.gitignore`
هستند: نفی با `!`، پوشه با `/` پایانی، لنگر با `/` آغازین.

```text
*        [^/]*        هر چیزی جز اسلش
**/      (?:.*/)?     صفر یا چند پوشه
?        [^/]         یک نویسه
[0-9]    [0-9]        کلاس نویسه
[!0-9]   [^0-9]       کلاس نفی‌شده
*.log    (?:^|/)[^/]*\.log$    در هر عمق
```

## خروجی واقعی JavaScript

```text
a.log              file ignored
nested/b.log       file ignored
keep.log           file -
build              file -
build              dir  ignored
dist/x.js          file -
src/x.js           file ignored
src/deep/y/z.js    file ignored
src/a.tmp          file ignored
src/deep/b.tmp     file -
---
["keep.log","build","dist/x.js","src/deep/b.tmp"]
```

## خروجی واقعی پایتون

```text
a.log              file ignored
nested/b.log       file ignored
keep.log           file -
build              file -
build              dir  ignored
dist/x.js          file -
src/x.js           file ignored
src/deep/y/z.js    file ignored
src/a.tmp          file ignored
src/deep/b.tmp     file -
---
["keep.log", "build", "dist/x.js", "src/deep/b.tmp"]
```

## یافته‌ها

**۱) الگویی که اسلش ندارد در هر عمق می‌گیرد.** `*.log` با پیشوند `(?:^|/)` به
`nested/b.log` هم رسید. اگر `^` تنها بود، فقط فایل ریشه گرفته می‌شد.

**۲) `**/` باید صفر پوشه هم بگیرد.** `src/**/*.js` هم `src/a.js` را گرفت و هم
`src/x/y/a.js` را. الگوی `(?:.*/)?` همین کار را می‌کند؛ `.*\/` بدون `?` فایل
سطح اول را از دست می‌داد.

**۳) `*` از اسلش نمی‌گذرد، `**` می‌گذرد.** `src/*.js` فایل `src/x/a.js` را
نگرفت. این تفاوت مهم‌ترین بخش glob است.

**۴) پوشه با اسلش پایانی فقط دایرکتوری را می‌گیرد.** `build/` روی فایل `build`
بی‌اثر بود و روی پوشهٔ `build` کار کرد. بدون این قاعده، فایلی به نام `build`
اشتباهاً نادیده گرفته می‌شد.

**۵) ترتیب قاعده‌ها نتیجه را عوض می‌کند.** `*.log` بعد از `!keep.log` فایل
`keep.log` را دوباره نادیده می‌گیرد. قاعدهٔ آخر برنده است، همان رفتار gitignore.

**۶) `/dist` فقط خود پوشه را می‌گیرد، نه محتوای آن.** `dist/x.js` در خروجی
ماند. gitignore واقعی محتوای پوشهٔ نادیده را هم رد می‌کند؛ این ابزار آن کار را
به عهدهٔ پیمایشگر می‌گذارد.

**۷) نویسهٔ ویژه باید escape شود.** `a.b` فقط `a.b` را گرفت و `axb` را نه.
بدون `escapeLiteral`، نقطه هر نویسه‌ای را می‌گرفت.

**۸) کلاس بسته‌نشده خطاست.** `a[b` پیام `unclosed class` داد. glob خراب نباید
بی‌صدا به regex ناقص تبدیل شود.

## اجرا

```bash
node --test            # 13
py -3 -m pytest -q     # 13
node globstar.js
py -3 globstar.py
```

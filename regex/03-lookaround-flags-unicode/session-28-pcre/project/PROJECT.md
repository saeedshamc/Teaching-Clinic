# پروژهٔ جلسهٔ ۲۸ — تجزیه‌گر تنظیمات

فایل تنظیمات ساده خط‌هایی مثل `theme = dark` دارد. با قابلیت‌های PCRE می‌شود
کلید و مقدار را در یک الگو گرفت، نقل‌قول‌های نادرست را رد کرد و تکرار را سنجید.

## کارها

1. `parseAssignment(text)` بنویس که کلید و مقدار را با گروه‌های نام‌دار بگیرد.
   `'theme = dark'` → `{ key: 'theme', value: 'dark' }`
2. `isQuoted(text)` بنویس که کوتیشن باز و بستهٔ یکسان بخواهد.
   `'"hi"'` → `true`، `'"hi\''` → `false`
3. `isRepeatedUnits(text, unit)` بنویس که تکرار یک واحد را با گروه غیرگرفتن بسنجد.
   `('abab', 'ab')` → `true`، `('aba', 'ab')` → `false`
4. `duplicatedWord(text)` بنویس که واژهٔ تکراری را با backreference پیدا کند.
   `'go go'` → `'go'`
5. `parseVersion(text)` بنویس که `major.minor` را با گروه‌های نام‌دار بدهد.
   `'2.14'` → `{ major: '2', minor: '14' }`
6. `sameKey(a, b)` بنویس که دو کلید را بی‌توجه به بزرگی و کوچکی مقایسه کند.
   `('Theme', 'theme')` → `true`
7. تست بنویس: `node --test` و `py -3 -m pytest -q`.

## نکتهٔ پیاده‌سازی

- واحد و کلید را escape کن؛ ورودی کاربر است.
- در JS `(?<name>)` و در Python `(?P<name>)` بنویس.
- `(?i:...)` برای مقایسهٔ بی‌توجه، بدون تغییر کل الگو.
- برای تکرار خالی، `false` بده؛ `(?:)+` بی‌معنی است.

## نمونهٔ خروجی

```text
parseAssignment('theme = dark') → { key: 'theme', value: 'dark' }
parseAssignment('theme')        → null
isQuoted('"hi"')                → true
isQuoted('"hi\'')               → false
isRepeatedUnits('abab', 'ab')   → true
isRepeatedUnits('a.a.', 'a.')   → true
duplicatedWord('go go')         → 'go'
parseVersion('2.14')            → { major: '2', minor: '14' }
sameKey('Theme', 'theme')       → true
sameKey('a.b', 'axb')           → false
```

## پرسش پایانی

اگر `parseAssignment` را روی `'theme = "dark mode"'` اجرا کنی، مقدار چه می‌شود؟
برای جدا کردن کوتیشن‌ها کدام الگو بهتر است و چرا؟

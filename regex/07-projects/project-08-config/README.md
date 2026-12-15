# پروژهٔ ۰۸ — پارسر INI و کلید-مقدار

این ابزار کانفیگ INI را می‌خواند: بخش `[name]`، جداکنندهٔ `=` یا `:`، کامنت
`;` و `#`، مقدار نقل‌قول‌دار با escape، و درج `${key}` از همان بخش یا بخش
`default`. خطای هر خط با شمارهٔ خط گزارش می‌شود و بقیهٔ خط‌ها خوانده می‌شوند.

```text
^\[([A-Za-z0-9_.-]+)\]$             سرصفحهٔ بخش
^([A-Za-z_][A-Za-z0-9_.-]*)\s*[:=]\s*(.*)$   کلید و مقدار
\s+[;#].*$                          کامنت درون‌خطی (فقط مقدار بی‌نقل‌قول)
\$\{([A-Za-z_][A-Za-z0-9_.-]*)\}    متغیر برای درج
```

## خروجی واقعی JavaScript

```text
{
  "default": {
    "name": "demo",
    "mode": "a # b",
    "greeting": "hello\nworld",
    "path": "C:\\temp"
  },
  "db": {
    "host": "localhost",
    "port": "5432",
    "dsn": "postgres://localhost:5432/demo"
  }
}
--- errors ---
line 10: bad line
line 11: bad section header
```

## خروجی واقعی پایتون

```text
{
  "default": {
    "name": "demo",
    "mode": "a # b",
    "greeting": "hello\nworld",
    "path": "C:\\temp"
  },
  "db": {
    "host": "localhost",
    "port": "5432",
    "dsn": "postgres://localhost:5432/demo"
  }
}
--- errors ---
line 10: bad line
line 11: bad section header
```

## یافته‌ها

**۱) کامنت درون‌خطی فقط بیرون نقل‌قول حذف می‌شود.** `name = demo ; inline`
مقدار `demo` داد، ولی `mode = "a # b"` مقدار `a # b` را نگه داشت. الگوی
`\s+[;#].*$` روی مقدار بی‌نقل‌قول اجرا می‌شود.

**۲) escape فقط در نقل‌قول دوگانه است.** `"hello\nworld"` به خط جدید تبدیل شد
و `"say \"hi\""` به `say "hi"`. در نقل‌قول تک، متن خام ماند: `'C:\temp'`
همان `C:\temp` شد، بدون تبدیل `\t`.

**۳) نقل‌قول باز خطا داشت، نه حدس.** `"open` با پیام
`unterminated quote` رد شد و در `errors` با شمارهٔ خط آمد.

**۴) خطای یک خط بقیه را متوقف نکرد.** خط ۱۰ `bad line` بود و خط ۱۱
`bad section header`؛ خط‌های سالم بخش `db` خوانده شدند.

**۵) درج چندمرحله‌ای است.** `dsn = postgres://${host}:${port}/${name}` مقدار
`host` و `port` را از بخش `db` و `name` را از بخش `default` گرفت و
`postgres://localhost:5432/demo` ساخت.

**۶) متغیر ناشناس دست‌نخورده می‌ماند.** `${missing}` حذف نشد و خطایی هم نداد.
حلقهٔ درج حداکثر ۱۰ بار اجرا می‌شود تا ارجاع چرخه‌ای تمام نشود.

**۷) کلید تکراری مقدار آخر را می‌گیرد.** `mode = a` سپس `mode = b` نتیجهٔ
`b` داد.

**۸) `interpolate: false` درج را خاموش می‌کند.** مقدار `${host}` همان‌طور که
نوشته شده بود ماند.

## اجرا

```bash
node --test            # 16
py -3 -m pytest -q     # 16
node config.js
py -3 config.py
```

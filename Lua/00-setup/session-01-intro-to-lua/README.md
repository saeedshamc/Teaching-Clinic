# جلسه ۱ — معرفی Lua و کاربردها

## اهداف یادگیری
- Lua چیست و تاریخچه‌اش
- کاربردهای اصلی Lua در دنیای واقعی
- چرا Lua برای یادگیری و پروژه‌های بزرگ مناسب است
- تفاوت Lua با زبان‌های دیگر

## پیش‌نیازها
- آشنایی مقدماتی با مفاهیم برنامه‌نویسی (متغیر، شرط، حلقه)

## زمان approx
- ۴۵–۶۰ دقیقه

## Lua چیست؟

**Lua** یک زبان برنامه‌نویسی سبک، سریع و قابل‌جاسازی است که در سال ۱۹۹۳ در دانشگاه PUCRio برزیل ساخته شد. نام آن در پرتغالی یعنی «ماه». امروزه نسخهٔ استاندارد آن **Lua 5.4** است.

### ویژگی‌های کلیدی
- **سبک و کوچک**: مفسر کامل Lua حدود ۱۰۰–۲۰۰ کیلوبایت است
- **سریع**: یکی از سریع‌ترین زبان‌های interpreted
- **قابل‌جاسازی**: به‌راحتی داخل C/C++ embed می‌شود
- **پویا**: dynamic typing با type safety اختیاری در 5.4
- **اولویت برای table**: همه‌چیز حول `table` می‌چرخد

## کاربردهای واقعی Lua

| حوزه | نمونه‌ها |
|---|---|
| **بازی** | World of Warcraft, Roblox (Luau), Angry Birds, Far Cry, American Girl |
| **اسکریپتینگ** | Redis scripting, Nginx/OpenResty, Neovim config, Redis Cluster |
| **Embedded** | Espressif ESP32/ESP8266, Arduino-compatible boards |
| **وب** | Lapis, Sailor, pegasis (web frameworks) |
| **ابزار** | TeX Live, MediaWiki templates, Redis, Apache httpd mod_lua |

## چرا Lua برای یادگیری؟

1. **سینتکس ساده**: فقط ۲۱ کلیدواژه — بقیه همه‌چیز را می‌توان با `function`, `table`, `if`, `while`, `for`, `do`, `end`, `then`, `else`, `elseif`, `return`, `break`, `local`, `and`, `or`, `not`, `in`, `nil`, `true`, `false`, `repeat`, `until`, `goto` بیان کرد
2. **یک مفهوم اصلی**: table — همه‌چیز (آرایه، dict، object، module) از table ساخته می‌شود
3. **Multi-return**: توابع می‌توانند چند مقدار برگردانند — انقلابی در طراحی API
4. **قابل‌حمل**: روی همه‌جا کار می‌کند — از میکروکنترلر تا سرور
5. **مستندات عالی**: `lua.org/manual` مرجع رسمی و کامل

## تفاوت با زبان‌های دیگر

| قابلیت | Lua | Python | JavaScript |
|---|---|---|---|
| Syntax size | بسیار کوچک | متوسط | متوسط |
| Multi-return | ✅ | ❌ (tuple workaround) | ❌ |
| Table همه‌کاره | ✅ | list+dict جدا | object+array جدا |
| Embeddable | ✅✅ | محدود | محدود |
| Performance | بالا | متوسط | بالا |

## سرفصل دوره

این دوره ۱۱۰ جلسه در ۶ فاز دارد:

- **فاز ۰**: Setup (۳ جلسه)
- **فاز ۱**: مبانی — types, operators, tables (۱۷ جلسه)
- **فاز ۲**: توابع و Coroutineها (۱۵ جلسه)
- **فاز ۳**: OOP با Metatables (۲۰ جلسه)
- **فاز ۴**: Stdlib و I/O (۲۰ جلسه)
- **فاز ۵**: اکوسیستم و تست (۲۰ جلسه)
- **فاز ۶**: پروژه‌های نهایی (۱۵ جلسه)

## کد این جلسه

فایل `code/main.lua` چند مثال ساده از Lua را نشان می‌دهد.

## تمرین

به `exercises/EXERCISES.md` مراجعه کنید.

## پروژه

به `project/PROJECT.md` مراجعه کنید — یک mini survey دربارهٔ Lua بنویسید.

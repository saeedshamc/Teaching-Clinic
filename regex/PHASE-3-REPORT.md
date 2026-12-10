# گزارش فاز ۳ — Lookaround، Flagها، یونیکد و موتورها

فاز ۳ دوازده جلسه دارد (۲۲ تا ۳۳). همه ساخته شدند، تست شدند و پوش شدند.

## جلسه‌ها

| جلسه | موضوع | تست‌های src (JS/Py) | solutions | project |
|---|---|---|---|---|
| ۲۲ | lookahead | ✅ | ✅ | ✅ |
| ۲۳ | lookbehind | ✅ | ✅ | ✅ |
| ۲۴ | ترکیب lookaround | ۱۳/۱۳ | ۸/۸ | ۷/۷ |
| ۲۵ | flagها | ۱۵/۱۵ | ۸/۸ | ۸/۸ |
| ۲۶ | Unicode و propertyها | ۱۳/۱۳ | ۸/۸ | ۵/۵ |
| ۲۷ | متن فارسی/عربی و RTL | ۱۳/۱۳ | ۸/۸ | ۷/۷ |
| ۲۸ | PCRE | ۱۴/۱۴ | ۸/۸ | ۶/۶ |
| ۲۹ | JavaScript | ۱۸/۱۶ | ۸/۸ | ۷/۷ |
| ۳۰ | Python `re` و `regex` | ۱۴/۱۵ | ۸/۸ | ۵/۷ |
| ۳۱ | Java و .NET | ۱۲/۱۳ | ۸/۸ | ۷/۷ |
| ۳۲ | Go (RE2) و Rust | ۱۳/۱۳ | ۸/۸ | ۶/۶ |
| ۳۳ | POSIX BRE/ERE | ۱۲/۱۳ | ۹/۹ | ۶/۶ |

شماره‌ها از آخرین اجرای `node --test` و `py -3 -m pytest -q` در هر پوشه گرفته شده‌اند.
جلسه‌های ۲۲ تا ۲۳ هم تست کامل داشتند؛ شمارش دقیقشان در README همان جلسه هست.

## probeهای واقعی

سه جلسه probe بومی دارند و خروجی‌شان در README آمده است:

- **۳۱:** `probe/Probe.java` با JDK 17 اجرا شد.
- **۳۲:** `probe/go/main.go` با Go 1.26 و `probe/rust` با Rust 1.98 اجرا شد.
- **۳۳:** `probe/probe.sh` با grep و sed و awk واقعی اجرا شد.

بقیهٔ جلسه‌ها با JavaScript (Node 24) و Python 3.14 اجرا شدند؛ `regex` 2026.11.15
در جلسهٔ ۳۰ استفاده شد.

## یافته‌های مهم فاز

- lookahead عرض صفر است؛ برای تطابق هم‌پوشان `matchAll` یا `findall` لازم است.
- Python lookbehind طول ثابت می‌خواهد؛ JS و Java طول متغیر را می‌پذیرند.
- JS `(?i:...)` دارد ولی `(?i)` ندارد؛ `\K` در JS به حرف `K` تبدیل می‌شود.
- Python 3.11+ possessive و atomic دارد؛ JS ندارد.
- `\p{L}` در JS فقط با `u` کار می‌کند؛ Python `re` آن را ندارد.
- `\d` در Go فقط ASCII است؛ در Rust، Python و JS رفتار یکسان نیست.
- RE2 و Rust lookaround و backreference ندارند و زمان اجرای خطی می‌دهند.
- نیم‌فاصله کاراکتر است، نه فاصله؛ `\S` آن را می‌گیرد.
- `[[:alpha:]]` مخصوص POSIX است و در JS و Python معنی ندارد.

## ساختار هر جلسه

هر جلسه همان الگوی دوره را دارد: `README.md`، `src/` با demo و تست،
`exercises/EXERCISES.md`، `solutions/` با پاسخ و تست، `project/PROJECT.md` و
`project/solution/`. هیچ `TODO` باز نمانده است و هر جلسه یک کامیت جدا دارد.

## قدم بعدی

فاز ۴: **Regex در زبان‌ها و ابزارها** — از جلسهٔ ۳۴ (JavaScript API) تا ۴۴
(تست و مستندسازی الگوها).

# تمرین‌های جلسهٔ ۴۲ — regex101

پاسخ در `solutions/`. تست: `node --test` و `py -3 -m pytest -q`.

## تمرین ۱ — توکن‌ها
`explain('^\d+$')` باید ۴ توکن بدهد: anchor، class، quantifier، anchor.

## تمرین ۲ — گروه نام‌دار
`explain('(?<w>[a-z]+)')` باید group، class، quantifier، group-close بدهد.

## تمرین ۳ — تملک
`explain('a++')` باید quantifier با مقدار `++` بدهد.

## تمرین ۴ — جمع
`summary` را بنویس که تعداد هر نوع توکن را بدهد.

## تمرین ۵ — پشتیبانی
بررسی کن کدام الگوها در JS کامپایل می‌شوند: `a(?=b)`، `a++`، `(?x) a`.

## تمرین ۶ — پشتیبانی پایتون
همان سه الگو را در Python بسنج. تفاوت را در README بنویس.

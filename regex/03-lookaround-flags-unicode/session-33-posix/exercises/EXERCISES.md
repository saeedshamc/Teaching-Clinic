# تمرین‌های جلسهٔ ۳۳ — POSIX BRE/ERE

پاسخ مرجع در `solutions/`. تست: `node --test` و `py -3 -m pytest -q`.
همهٔ الگوها با ERE نوشته می‌شوند؛ تبدیل به BRE در پاسخ توضیح داده شده است.

## تمرین ۱ — رقم POSIX
تابع `isDigits(text)` بنویس که فقط رقم‌های `0-9` را قبول کند.
`'0123'` → `true`، `'۱۲۳'` → `false`.

## تمرین ۲ — شناسه
تابع `isIdentifier(text)` بنویس که با حرف یا `_` شروع شود و بعد حرف و رقم داشته باشد.
`'_x1'` → `true`، `'1ab'` → `false`.

## تمرین ۳ — alternation
تابع `isPet(text)` بنویس که فقط `cat` یا `dog` را قبول کند.
`'dog'` → `true`، `'cow'` → `false`.

## تمرین ۴ — گروه تکرارشده
تابع `isRepeatedAb(text)` بنویس که فقط تکرار `ab` را قبول کند.
`'abab'` → `true`، `'aba'` → `false`.

## تمرین ۵ — حرف اختیاری
تابع `isColor(text)` بنویس که `color` و `colour` را قبول کند.
`'colour'` → `true`، `'colr'` → `false`.

## تمرین ۶ — بازه
تابع `isYear(text)` بنویس که دو تا چهار رقم را قبول کند.
`'1234'` → `true`، `'12345'` → `false`.

## تمرین ۷ — حذف رقم با sed
تابع `removeDigits(text)` بنویس که مثل `sed 's/[0-9]//g'` کار کند.
`'a1b22'` → `'ab'`.

## تمرین ۸ — میدان دوم
تابع `secondField(text)` بنویس که مثل `awk -F, '{print $2}'` کار کند.
`'a,b,c'` → `'b'`، `'a'` → `null`.

## تمرین ۹ — فیلتر خط مانند grep
تابع `filterLines(text, pattern)` بنویس که خط‌های مطابق را برگرداند.
`('cat\ndog\ncow', '^(cat|dog)$')` → `['cat', 'dog']`.

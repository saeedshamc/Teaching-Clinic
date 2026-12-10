# تمرین‌های جلسهٔ ۳۶ — PHP و PCRE

پاسخ در `solutions/`. تست: `php tests.php` و `node --test`.

## تمرین ۱ — همهٔ عددها
تابع `match_all($pattern, $value)` بنویس که همهٔ تطابق‌ها را بدهد.
`match_all('/\d+/', 'a1b22')` → `['1', '22']`

## تمرین ۲ — دو برابر رقم
تابع `double_digits($value)` با `preg_replace_callback` بنویس.
`'a1b2'` → `'a2b4'`

## تمرین ۳ — قلاب برای واژه
تابع `bracket_word($value)` بنویس که اولین واژه را در قلاب بگذارد.
`'ab 12'` → `'[ab] 12'`
راهنما: PCRE در PHP برای گروه نام‌دار در جایگزینی، از `$1` استفاده کن.

## تمرین ۴ — برش با حد
تابع `split_limit($value, $limit)` با `preg_split` بنویس.
`('a,b,c', 2)` → `['a', 'b,c']`

## تمرین ۵ — escape
تابع `escape_literal($value)` با `preg_quote` بنویس.
الگوی `'/^' . escape_literal('a.b') . '$/'` باید فقط `a.b` را بپذیرد.

## تمرین ۶ — رقم یونیکد
تابع `has_unicode_digit($value)` بنویس که برای `'۱۲۳'` مقدار `true` بدهد.

# پروژهٔ جلسهٔ ۳۶ — پاک‌سازی دادهٔ فرم

دادهٔ فرم کاربر را با PCRE در PHP پاک کن.

## کارها

1. `clean_phone($text)` — فقط رقم‌ها را نگه دارد.
   `'021-1234'` → `'0211234'`
2. `normalize_digits($text)` — رقم عربی و فارسی را به ASCII تبدیل کند
   (`'۱۲۳'` → `'123'`).
3. `mask_digits($text)` — هر رقم را با `#` بپوشاند و تعداد را بدهد (از `preg_match_all`).
4. `escape_and_match($text, $candidate)` — متن را `preg_quote` کند و برابر بودن را بسنجد.
5. `split_fields($text, $limit)` — با `preg_split` ببرد.
6. `has_word($text)` — وجود واژهٔ لاتین را بسنجد.
7. تست بنویس: `php tests.php`.

## نکته‌ها

- برای رقم یونیکد `/\d/u` یا بهتر `/\p{Nd}/u`.
- PCRE در PHP برای گروه نام‌دار در جایگزینی `$1` می‌خواهد.
- `preg_split` با `PREG_SPLIT_DELIM_CAPTURE` جداکننده را نگه می‌دارد.
- الگوی خراب `false` می‌دهد و `preg_last_error_msg()` پیام می‌دهد.

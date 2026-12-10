# پروژهٔ جلسهٔ ۳۹ — گزارش خط فرمان

یک فایل متن ساده را با `grep`، `sed` و `awk` تحلیل کن.

## کارها

1. `full_lines` — فقط خط‌های `cat` و `dog`.
2. `all_numbers` — همهٔ عددها در یک خط، با فاصله.
3. `count_digits` — تعداد رقم.
4. `swap_pair` — جابه‌جایی دو گروه با BRE.
5. `bracket_numbers` — قلاب با `sed -E`.
6. `sum_second` — جمع ستون دوم با `awk`.
7. `match_position` — `RSTART` و `RLENGTH`.
8. `mask_digits` — `gsub` در `awk`.
9. تست: `bash tests.sh`.

## نکته‌ها

- BRE برای گروه `\(...\)` می‌خواهد؛ ERE با `-E` از `(...)` استفاده می‌کند.
- `sed` استاندارد `\d` را نمی‌فهمد؛ `[0-9]` بنویس.
- `grep -P` در GNU grep هست، ولی قابل حمل نیست.
- `awk` با `-F` جداکننده می‌گیرد.

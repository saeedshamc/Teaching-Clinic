# پروژهٔ جلسهٔ ۴۲ — تحلیل‌گر الگو

ابزاری بساز که الگو را مثل regex101 بخواند.

## کارها

1. `explain(pattern)` — فهرست توکن‌ها با نوع.
2. `summary(pattern)` — تعداد هر نوع.
3. `features(pattern)` — نوع‌های یکتا.
4. `supportTable(patterns)` — پشتیبانی در موتور فعلی.
5. تست: `node --test` و `py -3 -m pytest -q`.

## نکته‌ها

- هر توکن یک نقش دارد: anchor، class، group، quantifier، dot، alternation.
- regex101 همین کار را در پنل Explanation می‌کند.
- برای بررسی پشتیبانی، الگو را کامپایل کن و خطا را بگیر.
- flavor را قبل از نوشتن الگو انتخاب کن.

# تمرین‌ها — جلسهٔ ۱۱۹

## آسان
1. `count_by_status` را برای appointments با date range filter هم extend کنید.
2. `avg_fee_by_status` را برای median fee هم محاسبه کنید — `$median` approximation.

## متوسط
3. `$facet` stage اضافه کنید — multiple aggregations در یک pipeline.
4. `$bucket` stage برای fee ranges تست کنید — `{$bucket: {groupBy: "$fee", boundaries: [0,50,100,200]}}`.

## سخت
5. `$graphLookup` برای recursive queries تست کنید — employee hierarchy.
6. Materialized view pattern پیاده کنید — pre-computed daily stats collection.

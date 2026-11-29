# پروژهٔ جلسه ۳۸ — ETL Pipeline

## صورت پروژه
یک ETL (Extract-Transform-Load) pipeline بسازید:
- `Extract` — data را از source بخوانید (mock)
- `Transform` — data را در isolate پردازش کنید
- `Load` — نتیجه را به "database" (mock) بنویسید
- `Pipeline` — orchestration با progress reporting
- `ETLPipeline` class که encapsulate کند
- error handling در هر مرحله
- `run()` — کل pipeline را اجرا کنید

نمونه:
```
[extract] Reading 100 records...
[transform] Processing batch 1/10...
[load] Writing 10 records to database...
[done] Pipeline complete in 1234ms
```

## پاسخ
`solution/main.dart`

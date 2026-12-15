# پروژه جلسه ۲۹ — Parallel Data Processing

## هدف

داده‌ها را روی Dispatchers مختلف پردازش کنید.

## مراحل

1. `suspend fun fetchFromNetwork(): List<Data>` — روی IO
2. `suspend fun processData(data: List<Data>): List<Result>` — روی Default
3. `suspend fun saveToDatabase(results: List<Result>)` — روی IO
4. در main همه را با withContext ترکیب کنید.

## معیار موفقیت

هر بخش روی dispatcher مناسب اجرا شود و thread names درست باشند.

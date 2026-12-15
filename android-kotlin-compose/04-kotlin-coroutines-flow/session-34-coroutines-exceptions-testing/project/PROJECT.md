# پروژه جلسه ۳۴ — Robust API Client

## هدف

یک API client بنویسید که خطاها را مدیریت کند و تست شود.

## مراحل

1. `suspend fun fetchData(endpoint: String): Result<Data>`
2. `class ApiClient` با retry logic
3. تست با runTest و mock.

## معیار موفقیت

خطاها مدیریت شوند و تست‌ها pass شوند.

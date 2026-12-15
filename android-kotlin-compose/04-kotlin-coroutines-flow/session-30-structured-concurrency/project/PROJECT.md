# پروژه جلسه ۳۰ — Download Manager با Structured Concurrency

## هدف

یک download manager بسازید که چند دانلود را با structured concurrency مدیریت کند.

## مراحل

1. `suspend fun download(url: String): Result<String>`
2. `class DownloadManager` با `CoroutineScope`
3. `fun downloadAll(urls: List<String>)` — با async و awaitAll
4. cancellation پشتیبانی شود.

## معیار موفقیت

دانلودها موازی انجام شوند، cancellation کار کند و scope درست مدیریت شود.

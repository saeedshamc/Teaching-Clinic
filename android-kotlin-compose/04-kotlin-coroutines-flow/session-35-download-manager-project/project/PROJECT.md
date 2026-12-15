# پروژه نهایی فاز ۳ — Download Manager

این پروژه فاز ۳ را جمع‌بندی می‌کند. کد در `src/` موجود است:

- `Models.kt` — data classها و sealed interface
- `DownloadManager.kt` — مدیریت دانلود با coroutine و Flow
- `Main.kt` — demo و collect

## اجرا

```bash
kotlinc src/*.kt -cp "core.jar:test.jar" -include-runtime -d downloader.jar
java -cp "downloader.jar;core.jar" MainKt
```

##‌ها

- coroutine و structured concurrency
- StateFlow و SharedFlow
- cancellation و retry
- progress tracking
- Flow operators

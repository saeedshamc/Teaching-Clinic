# پروژهٔ نهایی — Worker Service

یک Background Worker Service کامل بسازید که:
- `Channel<T>` یا persistent queue برای jobs
- حداقل ۲ notification channel (مثلاً Console + File)
- Retry logic برای failed jobs
- Graceful shutdown
- Windows Service یا systemd deployment instructions
- README با run/deploy guide

## معیار موفقیت
- `dotnet build` موفق
- `dotnet run` jobها را پردازش کند
- README کامل با deployment guide

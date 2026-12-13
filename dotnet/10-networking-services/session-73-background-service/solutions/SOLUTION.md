# پاسخ تمرین‌های جلسه ۷۳

1. Base class برای long-running background tasks با ExecuteAsync
2. IHostedService = interface؛ BackgroundService = convenience base class
3. Graceful shutdown — cancellation propagation
4. `new Timer(callback, null, dueTime, period)`
5. `using var scope = _serviceProvider.CreateScope()` سپس resolve DbContext
6. Queue + BackgroundService که items را پردازش می‌کند

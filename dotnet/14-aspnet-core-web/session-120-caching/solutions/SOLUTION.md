# پاسخ تمرین‌های جلسه ۱۲۰

1. Reduce DB load, improve performance, scale better
2. IMemoryCache = in-process؛ IDistributedCache = Redis/shared
3. Check cache → if miss → get from DB → store in cache → return
4. `IMemoryCache.GetOrCreateAsync` with `AbsoluteExpirationRelativeToNow`
5. `_cache.Remove(key)` when data changes
6. `AddStackExchangeRedisCache` + `IDistributedCache.GetStringAsync/SetStringAsync`

# جلسه ۱۲۰ — Caching

## اهداف یادگیری
- In-memory caching با IMemoryCache
- Distributed caching با IDistributedCache
- Cache-aside pattern
- Cache invalidation
- Response caching
- Cache expiration policies

## پیش‌نیازها
- جلسهٔ ۱۱۹

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. چرا Caching؟

- Reduce database load
- Improve response times
- Reduce external API calls
- Better scalability

## ۲. In-Memory Cache

```csharp
builder.Services.AddMemoryCache();

public class CacheService
{
    private readonly IMemoryCache _cache;
    public CacheService(IMemoryCache cache) => _cache = cache;

    public async Task<T?> GetOrCreateAsync<T>(string key, Func<Task<T>> factory)
    {
        return await _cache.GetOrCreateAsync(key, async entry =>
        {
            entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
            return await factory();
        });
    }
}
```

## ۳. Cache-Aside Pattern

```csharp
public async Task<Patient?> GetPatientAsync(int id)
{
    var key = $"patient:{id}";
    return await _cache.GetOrCreateAsync(key, async () =>
    {
        return await _dbContext.Patients.FindAsync(id);
    });
}
```

## 4. Cache Invalidation

```csharp
// When data changes
public async Task UpdatePatientAsync(Patient patient)
{
    _dbContext.Patients.Update(patient);
    await _dbContext.SaveChangesAsync();

    // Invalidate cache
    _cache.Remove($"patient:{patient.Id}");
}
```

## 5. Distributed Cache (Redis)

```csharp
builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = "localhost:6379";
});

public class DistributedCacheService
{
    private readonly IDistributedCache _cache;

    public async Task<T?> GetOrCreateAsync<T>(string key, Func<Task<T>> factory)
    {
        var cached = await _cache.GetStringAsync(key);
        if (cached != null)
            return JsonSerializer.Deserialize<T>(cached);

        var value = await factory();
        await _cache.SetStringAsync(key, JsonSerializer.Serialize(value),
            new DistributedCacheEntryOptions
            {
                AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10)
            });
        return value;
    }
}
```

## 6. Cache Expiration

| Type | Use |
|---|---|
| Absolute | Expire after fixed time |
| Sliding | Expire after inactivity |
| Token-based | Expire when token triggered |

```csharp
entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
entry.SlidingExpiration = TimeSpan.FromMinutes(2);
```

## 7. Response Caching

```csharp
// Middleware-based
app.UseResponseCaching();

// Or manual
app.MapGet("/api/data", [ResponseCache(Duration = 60)] () =>
    Results.Ok(data));
```

## 8. Best Practices

- Cache expensive operations
- Set appropriate expiration
- Invalidate on data changes
- Use distributed cache for multi-server
- Monitor cache hit rates
- Consider cache stampede protection

## 9. پروژهٔ این جلسه

- In-memory cache service
- Distributed cache service
- Cache-aside pattern
- Cache invalidation

## جمع‌بندی
- IMemoryCache = in-process cache
- IDistributedCache = Redis/multi-server
- Cache-aside = check cache → DB → cache
- Always invalidate on changes
- جلسهٔ بعد: HealthCheck و OpenAPI

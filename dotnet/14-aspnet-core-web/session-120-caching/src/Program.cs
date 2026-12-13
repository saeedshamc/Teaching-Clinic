using Caching120.Services;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Caching.Distributed;
using Microsoft.Extensions.Caching.StackExchangeRedis;

var builder = WebApplication.CreateBuilder(args);

// In-memory cache
builder.Services.AddMemoryCache();
builder.Services.AddSingleton<ICacheService, CacheService>();

// Distributed cache (Redis or in-memory for dev)
builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = builder.Configuration.GetConnectionString("Redis") ?? "localhost:6379";
});
builder.Services.AddSingleton<IDistributedCacheService, DistributedCacheService>();
builder.Services.AddSingleton<IResponseCacheService, ResponseCacheService>();

var app = builder.Build();

app.MapGet("/cache/{key}", async (string key, ICacheService cache) =>
{
    var value = await cache.GetOrCreateAsync(key, async () =>
    {
        await Task.Delay(100); // simulate expensive operation
        return $"Generated value for {key} at {DateTime.UtcNow}";
    });
    return Results.Ok(new { key, value });
});

app.MapGet("/cache/{key}/invalidate", (string key, ICacheService cache) =>
{
    cache.Remove(key);
    return Results.Ok(new { message = $"Cache invalidated for {key}" });
});

app.MapGet("/distributed/{key}", async (string key, IDistributedCacheService cache) =>
{
    var value = await cache.GetOrCreateAsync(key, async () =>
    {
        await Task.Delay(50);
        return $"Distributed value for {key}";
    });
    return Results.Ok(new { key, value });
});

app.MapGet("/response-cached", (HttpContext ctx, IResponseCacheService cache) =>
{
    var cached = cache.Get("response-data");
    if (cached != null) return Results.Content(cached, "application/json");

    var data = new { message = "This is cached response", timestamp = DateTime.UtcNow };
    cache.Set("response-data", System.Text.Json.JsonSerializer.Serialize(data), TimeSpan.FromMinutes(5));
    return Results.Ok(data);
});

app.Run();

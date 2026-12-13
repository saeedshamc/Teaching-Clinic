using Microsoft.Extensions.Caching.Distributed;
using System.Text.Json;

namespace Caching120.Services;

public interface IDistributedCacheService
{
    Task<T?> GetOrCreateAsync<T>(string key, Func<Task<T>> factory);
    Task RemoveAsync(string key);
}

public class DistributedCacheService : IDistributedCacheService
{
    private readonly IDistributedCache _cache;
    public DistributedCacheService(IDistributedCache cache) => _cache = cache;

    public async Task<T?> GetOrCreateAsync<T>(string key, Func<Task<T>> factory)
    {
        var cached = await _cache.GetStringAsync(key);
        if (cached != null)
            return JsonSerializer.Deserialize<T>(cached);

        var value = await factory();
        await _cache.SetStringAsync(key, JsonSerializer.Serialize(value),
            new DistributedCacheEntryOptions { AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10) });
        return value;
    }

    public Task RemoveAsync(string key) => _cache.RemoveAsync(key);
}

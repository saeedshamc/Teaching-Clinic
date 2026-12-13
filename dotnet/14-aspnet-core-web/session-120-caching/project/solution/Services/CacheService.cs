using Microsoft.Extensions.Caching.Memory;

namespace CachingApp.Services;

public interface ICacheService
{
    Task<T?> GetOrCreateAsync<T>(string key, Func<Task<T>> factory);
    void Remove(string key);
    void Set<T>(string key, T value, TimeSpan? expiration = null);
    T? Get<T>(string key);
}

public class CacheService : ICacheService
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

    public void Remove(string key) => _cache.Remove(key);

    public void Set<T>(string key, T value, TimeSpan? expiration = null)
    {
        var options = new MemoryCacheEntryOptions();
        if (expiration.HasValue) options.AbsoluteExpirationRelativeToNow = expiration.Value;
        _cache.Set(key, value, options);
    }

    public T? Get<T>(string key) => _cache.TryGetValue(key, out T? value) ? value : default;
}

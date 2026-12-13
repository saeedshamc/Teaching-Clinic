using Microsoft.Extensions.Caching.Memory;

namespace Caching120.Services;

public interface IResponseCacheService
{
    string? Get(string key);
    void Set(string key, string value, TimeSpan? expiration = null);
}

public class ResponseCacheService : IResponseCacheService
{
    private readonly IMemoryCache _cache;
    public ResponseCacheService(IMemoryCache cache) => _cache = cache;

    public string? Get(string key) => _cache.Get<string>(key);

    public void Set(string key, string value, TimeSpan? expiration = null)
    {
        var options = new MemoryCacheEntryOptions();
        if (expiration.HasValue) options.AbsoluteExpirationRelativeToNow = expiration.Value;
        _cache.Set(key, value, options);
    }
}

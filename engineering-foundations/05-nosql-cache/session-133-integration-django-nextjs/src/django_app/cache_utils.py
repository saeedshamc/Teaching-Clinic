"""Django + Redis caching utilities."""
import json, hashlib
from django.core.cache import cache

def cache_key(prefix: str, *args) -> str:
    """Generate consistent cache key."""
    raw = f"{prefix}:{':'.join(str(a) for a in args)}"
    return hashlib.md5(raw.encode()).hexdigest()[:16]

def get_or_set(key: str, fetch_func, timeout: int = 300):
    """Cache-aside pattern for Django."""
    data = cache.get(key)
    if data is not None:
        return data
    data = fetch_func()
    cache.set(key, data, timeout)
    return data

def invalidate_pattern(pattern: str):
    """Invalidate all keys matching pattern."""
    # Note: requires redis-py directly, not Django cache API
    from django_redis import get_redis_connection
    r = get_redis_connection("default")
    for key in r.scan_iter(match=pattern):
        r.delete(key)

class CachedQuerySet:
    """Wrapper for cached queryset results."""

    def __init__(self, queryset, cache_prefix: str, timeout: int = 300):
        self.qs = queryset
        self.prefix = cache_prefix
        self.timeout = timeout

    def all(self):
        key = cache_key(f"{self.prefix}:all")
        return get_or_set(key, lambda: list(self.qs), self.timeout)

    def filter(self, **kwargs):
        key = cache_key(f"{self.prefix}:filter", *sorted(kwargs.items()))
        return get_or_set(key, lambda: list(self.qs.filter(**kwargs)), self.timeout)

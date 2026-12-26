"""API caching strategies: ETags, Cache-Control, server-side cache."""
import hashlib, json, time
from dataclasses import dataclass

# ---------- ETag generation ----------

def generate_etag(data) -> str:
    """Generate ETag from response data."""
    content = json.dumps(data, sort_keys=True).encode()
    return f'"{hashlib.md5(content).hexdigest()}"'

def weak_etag(data) -> str:
    """Weak ETag (W/) — for semantically equivalent responses."""
    return f'W/{generate_etag(data)}'

# ---------- Cache-Control directives ----------

class CacheControl:
    """Build Cache-Control header."""

    def __init__(self):
        self.directives = []

    def public(self): self.directives.append("public"); return self
    def private(self): self.directives.append("private"); return self
    def no_cache(self): self.directives.append("no-cache"); return self
    def no_store(self): self.directives.append("no-store"); return self
    def must_revalidate(self): self.directives.append("must-revalidate"); return self
    def max_age(self, seconds: int): self.directives.append(f"max-age={seconds}"); return self
    def s_maxage(self, seconds: int): self.directives.append(f"s-maxage={seconds}"); return self
    def immutable(self): self.directives.append("immutable"); return self
    def stale_while_revalidate(self, seconds: int):
        self.directives.append(f"stale-while-revalidate={seconds}"); return self

    def build(self) -> str:
        return ", ".join(self.directives)

# ---------- Cache strategies ----------

@dataclass
class CacheEntry:
    data: any
    etag: str
    cached_at: float
    ttl: int
    headers: dict = None

class ServerCache:
    """Simple in-memory server-side cache."""

    def __init__(self):
        self._cache: dict[str, CacheEntry] = {}

    def key(self, method: str, path: str, params: dict = None, user_id: str = None) -> str:
        """Generate cache key."""
        parts = [method, path]
        if params: parts.append(json.dumps(params, sort_keys=True))
        if user_id: parts.append(f"user:{user_id}")
        readable = ":".join([method, path] + ([json.dumps(params, sort_keys=True)] if params else []))
        digest = hashlib.sha256("|".join(parts).encode()).hexdigest()[:16]
        return f"{readable}:{digest}"

    def get(self, key: str) -> CacheEntry | None:
        entry = self._cache.get(key)
        if entry and time.time() - entry.cached_at < entry.ttl:
            return entry
        if entry: del self._cache[key]  # expired
        return None

    def set(self, key: str, data: any, ttl: int = 300, headers: dict = None):
        etag = generate_etag(data)
        self._cache[key] = CacheEntry(data, etag, time.time(), ttl, headers)

    def invalidate(self, key: str):
        self._cache.pop(key, None)

    def invalidate_pattern(self, pattern: str):
        """Invalidate keys matching pattern (e.g., 'patients:*')."""
        # For real impl, use Redis pattern matching
        keys_to_delete = [k for k in self._cache if pattern in k]
        for k in keys_to_delete: del self._cache[k]

# ---------- Conditional Request Handler ----------

class ConditionalRequestHandler:
    """Handle If-None-Match / If-Modified-Since."""

    def __init__(self, cache: ServerCache):
        self.cache = cache

    def handle_get(self, method: str, path: str, params: dict,
                   fetch_fn, user_id: str = None,
                   if_none_match: str = None) -> tuple[int, dict, dict]:
        """Handle GET with caching. Returns (status, body, headers)."""
        key = self.cache.key(method, path, params, user_id)

        # Check cache
        entry = self.cache.get(key)
        if entry:
            # Check If-None-Match
            if if_none_match and if_none_match == entry.etag:
                return 304, {}, {
                    "ETag": entry.etag,
                    "Cache-Control": "private, max-age=300",
                }
            return 200, entry.data, {
                "ETag": entry.etag,
                "Cache-Control": "private, max-age=300",
                "X-Cache": "HIT",
            }

        # Fetch fresh
        data = fetch_fn()
        self.cache.set(key, data, ttl=300)
        etag = generate_etag(data)

        # Check If-None-Match on fresh data too
        if if_none_match and if_none_match == etag:
            return 304, {}, {"ETag": etag}

        return 200, data, {
            "ETag": etag,
            "Cache-Control": "private, max-age=300",
            "X-Cache": "MISS",
        }

# ---------- Cache Invalidation ----------

class CacheInvalidator:
    """Smart cache invalidation strategies."""

    @staticmethod
    def on_create(cache: ServerCache, resource: str):
        """Invalidate list cache when item created."""
        cache.invalidate_pattern(resource)

    @staticmethod
    def on_update(cache: ServerCache, resource: str, item_id: int):
        """Invalidate item + list cache."""
        cache.invalidate_pattern(f"{resource}:{item_id}")
        cache.invalidate_pattern(resource)

    @staticmethod
    def on_delete(cache: ServerCache, resource: str, item_id: int):
        """Invalidate item + list cache."""
        cache.invalidate(f"{resource}:{item_id}")
        cache.invalidate_pattern(resource)

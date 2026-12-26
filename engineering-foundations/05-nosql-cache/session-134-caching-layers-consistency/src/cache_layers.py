"""Multi-layer caching architecture & consistency models."""
import fakeredis, json, time, hashlib

# ---------- Cache layers ----------

class CacheLayer:
    """Base cache layer interface."""
    def get(self, key): ...
    def set(self, key, value, ttl=None): ...
    def delete(self, key): ...

class BrowserCache(CacheLayer):
    """Simulated browser cache (HTTP headers)."""
    def __init__(self):
        self.store = {}
    def get(self, key):
        return self.store.get(key)
    def set(self, key, value, ttl=None):
        self.store[key] = {"value": value, "expires": time.time() + (ttl or 300)}
    def delete(self, key):
        self.store.pop(key, None)

class CDNSim(CacheLayer):
    """Simulated CDN edge cache."""
    def __init__(self):
        self.store = {}
    def get(self, key):
        entry = self.store.get(key)
        if entry and entry["expires"] > time.time():
            return entry["value"]
        return None
    def set(self, key, value, ttl=None):
        self.store[key] = {"value": value, "expires": time.time() + (ttl or 3600)}
    def delete(self, key):
        self.store.pop(key, None)

class RedisCache(CacheLayer):
    """Redis-backed cache."""
    def __init__(self):
        self.r = fakeredis.FakeRedis(decode_responses=True)
    def get(self, key):
        v = self.r.get(key)
        return json.loads(v) if v else None
    def set(self, key, value, ttl=None):
        self.r.set(key, json.dumps(value))
        if ttl: self.r.expire(key, ttl)
    def delete(self, key):
        self.r.delete(key)

class OriginServer:
    """Simulated origin (database/API)."""
    def __init__(self):
        self.data = {}
        self.request_count = 0
    def fetch(self, key):
        self.request_count += 1
        return self.data.get(key, f"origin:{key}")
    def write(self, key, value):
        self.data[key] = value
        self.request_count += 1

# ---------- Multi-layer cache ----------

class MultiLayerCache:
    """Browser → CDN → Redis → Origin cascade."""

    def __init__(self):
        self.browser = BrowserCache()
        self.cdn = CDNSim()
        self.redis = RedisCache()
        self.origin = OriginServer()
        self.hit_stats = {"browser": 0, "cdn": 0, "redis": 0, "origin": 0}

    def get(self, key: str) -> dict:
        """Cascade through layers — return first hit."""
        # Browser
        if (v := self.browser.get(key)) is not None:
            self.hit_stats["browser"] += 1
            return {"value": v, "layer": "browser"}

        # CDN
        if (v := self.cdn.get(key)) is not None:
            self.hit_stats["cdn"] += 1
            self.browser.set(key, v, ttl=60)  # populate browser
            return {"value": v, "layer": "cdn"}

        # Redis
        if (v := self.redis.get(key)) is not None:
            self.hit_stats["redis"] += 1
            self.cdn.set(key, v, ttl=300)
            self.browser.set(key, v, ttl=60)
            return {"value": v, "layer": "redis"}

        # Origin
        v = self.origin.fetch(key)
        self.hit_stats["origin"] += 1
        self.redis.set(key, v, ttl=600)
        self.cdn.set(key, v, ttl=3600)
        self.browser.set(key, v, ttl=60)
        return {"value": v, "layer": "origin"}

    def invalidate(self, key: str, layers: list[str] = None):
        """Invalidate key across specified layers."""
        layers = layers or ["browser", "cdn", "redis"]
        for layer in layers:
            getattr(self, layer).delete(key)

    def stats(self) -> dict:
        total = sum(self.hit_stats.values())
        return {
            **self.hit_stats,
            "hit_rate": (total - self.hit_stats["origin"]) / total * 100 if total else 0,
            "origin_requests": self.origin.request_count,
        }

# ---------- Consistency models ----------

class DictStore:
    """Dict-backed store with both dict and cache-like interfaces."""
    def __init__(self):
        self.data = {}
    def get(self, key):
        return self.data.get(key)
    def set(self, key, value, ttl=None):
        self.data[key] = value
    def delete(self, key):
        self.data.pop(key, None)
    def __setitem__(self, key, value):
        self.data[key] = value
    def __getitem__(self, key):
        return self.data[key]
    def __contains__(self, key):
        return key in self.data

class CacheConsistency:
    """Consistency strategies for cache + DB."""

    STRATEGIES = ["write-through", "write-back", "cache-aside", "read-through", "write-around"]

    @staticmethod
    def write_through(cache, db, key, value):
        """Write to cache + DB simultaneously."""
        db[key] = value
        cache.set(key, value)

    @staticmethod
    def write_back(cache, db, key, value, write_queue):
        """Write to cache, queue DB write for later."""
        cache.set(key, value)
        write_queue.append((key, value))

    @staticmethod
    def cache_aside(cache, db, key, value):
        """Write to DB, invalidate cache."""
        db[key] = value
        cache.delete(key)

    @staticmethod
    def read_through(cache, db, key):
        """Read from cache, on miss fetch from DB and populate cache."""
        v = cache.get(key)
        if v is not None:
            return v
        v = db.get(key)
        if v is not None:
            cache.set(key, v)
        return v

    @staticmethod
    def write_around(cache, db, key, value):
        """Write to DB only, bypass cache."""
        db[key] = value
        cache.delete(key)  # ensure stale data removed

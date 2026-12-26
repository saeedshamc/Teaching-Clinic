"""Caching patterns: cache-aside, write-through, write-behind, read-through."""
import fakeredis, time, json

def get_redis():
    return fakeredis.FakeRedis(decode_responses=True)

class Database:
    """Simulated database."""
    def __init__(self):
        self.data = {"user:1": {"name": "Ali", "age": 30}, "user:2": {"name": "Reza", "age": 25}}
        self.reads = 0
        self.writes = 0

    def get(self, key):
        self.reads += 1
        return self.data.get(key)

    def set(self, key, value):
        self.writes += 1
        self.data[key] = value

# ---------- Cache-Aside (Lazy Loading) ----------

class CacheAside:
    """App manages cache — check cache first, then DB."""

    def __init__(self, cache, db, ttl=300):
        self.cache = cache
        self.db = db
        self.ttl = ttl

    def get(self, key):
        # 1. Check cache
        cached = self.cache.get(key)
        if cached:
            return json.loads(cached), "cache-hit"
        # 2. Miss → fetch from DB
        data = self.db.get(key)
        if data is None:
            return None, "not-found"
        # 3. Populate cache
        self.cache.setex(key, self.ttl, json.dumps(data))
        return data, "cache-miss"

    def set(self, key, value):
        # Write to DB first, then invalidate cache
        self.db.set(key, value)
        self.cache.delete(key)  # invalidate, not update

    def delete(self, key):
        self.db.data.pop(key, None)
        self.cache.delete(key)

# ---------- Write-Through ----------

class WriteThrough:
    """Write to cache AND DB synchronously."""

    def __init__(self, cache, db, ttl=300):
        self.cache = cache
        self.db = db
        self.ttl = ttl

    def get(self, key):
        cached = self.cache.get(key)
        if cached:
            return json.loads(cached), "cache-hit"
        data = self.db.get(key)
        if data:
            self.cache.setex(key, self.ttl, json.dumps(data))
        return data, "cache-miss" if data else "not-found"

    def set(self, key, value):
        # Write to BOTH cache and DB
        self.db.set(key, value)
        self.cache.setex(key, self.ttl, json.dumps(value))

    def delete(self, key):
        self.db.data.pop(key, None)
        self.cache.delete(key)

# ---------- Write-Behind (Write-Back) ----------

class WriteBehind:
    """Write to cache, async flush to DB."""

    def __init__(self, cache, db, ttl=300):
        self.cache = cache
        self.db = db
        self.ttl = ttl
        self.pending_writes = {}  # dirty keys

    def get(self, key):
        cached = self.cache.get(key)
        if cached:
            return json.loads(cached), "cache-hit"
        data = self.db.get(key)
        if data:
            self.cache.setex(key, self.ttl, json.dumps(data))
        return data, "cache-miss" if data else "not-found"

    def set(self, key, value):
        # Write to cache immediately, queue for DB
        self.cache.setex(key, self.ttl, json.dumps(value))
        self.pending_writes[key] = value

    def flush(self):
        """Flush pending writes to DB."""
        for key, value in self.pending_writes.items():
            self.db.set(key, value)
        self.pending_writes.clear()

    def delete(self, key):
        self.cache.delete(key)
        self.db.data.pop(key, None)
        self.pending_writes.pop(key, None)

# ---------- Read-Through ----------

class ReadThrough:
    """Cache itself fetches from DB on miss (cache library does it)."""

    def __init__(self, cache, db, ttl=300):
        self.cache = cache
        self.db = db
        self.ttl = ttl

    def get(self, key):
        cached = self.cache.get(key)
        if cached:
            return json.loads(cached), "cache-hit"
        # Cache miss → fetch from DB (synchronous in this impl)
        data = self.db.get(key)
        if data:
            self.cache.setex(key, self.ttl, json.dumps(data))
            return data, "cache-miss"
        return None, "not-found"

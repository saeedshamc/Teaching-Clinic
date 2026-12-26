"""Cache invalidation strategies: TTL, write-invalidate, event-driven, versioning."""
import fakeredis, json, time

def get_redis():
    return fakeredis.FakeRedis(decode_responses=True)

# ---------- Strategy 1: TTL-based ----------

class TTLInvalidation:
    """Expire after fixed time — simplest but stale data possible."""

    def __init__(self, cache, ttl=300):
        self.cache = cache
        self.ttl = ttl

    def set(self, key, value):
        self.cache.setex(key, self.ttl, json.dumps(value))

    def get(self, key):
        data = self.cache.get(key)
        return json.loads(data) if data else None

# ---------- Strategy 2: Write-Invalidate ----------

class WriteInvalidate:
    """Invalidate cache on write — cache-aside pattern."""

    def __init__(self, cache, db):
        self.cache = cache
        self.db = db

    def set(self, key, value):
        self.db[key] = value
        self.cache.delete(key)  # invalidate

    def get(self, key):
        cached = self.cache.get(key)
        if cached: return json.loads(cached), "hit"
        data = self.db.get(key)
        if data is not None:
            self.cache.setex(key, 300, json.dumps(data))
        return data, "miss"

# ---------- Strategy 3: Version-based ----------

class VersionInvalidation:
    """Version keys — update version → old keys orphaned."""

    def __init__(self, cache):
        self.cache = cache

    def _versioned_key(self, key):
        version = self.cache.get(f"ver:{key}") or "1"
        return f"{key}:v{version}", version

    def set(self, key, value):
        vkey, version = self._versioned_key(key)
        self.cache.setex(vkey, 300, json.dumps(value))

    def invalidate(self, key):
        """Bump version → old key no longer found."""
        _, version = self._versioned_key(key)
        new_version = str(int(version) + 1)
        self.cache.set(f"ver:{key}", new_version)

    def get(self, key):
        vkey, _ = self._versioned_key(key)
        data = self.cache.get(vkey)
        return json.loads(data) if data else None

# ---------- Strategy 4: Tag-based ----------

class TagInvalidation:
    """Tag keys → invalidate all keys with tag."""

    def __init__(self, cache):
        self.cache = cache

    def set(self, key, value, tags: list[str] = None):
        tags = tags or []
        payload = {"data": value, "tags": tags}
        self.cache.setex(key, 300, json.dumps(payload))
        for tag in tags:
            self.cache.sadd(f"tag:{tag}", key)

    def invalidate_tag(self, tag: str):
        """Invalidate all keys with this tag."""
        keys = self.cache.smembers(f"tag:{tag}")
        if keys:
            self.cache.delete(*keys)
            self.cache.delete(f"tag:{tag}")

    def get(self, key):
        data = self.cache.get(key)
        if not data: return None
        return json.loads(data)["data"]

# ---------- Strategy 5: Event-driven ----------

class EventInvalidation:
    """Publish invalidation events → subscribers invalidate."""

    def __init__(self, cache):
        self.cache = cache
        self.subscribers = {}  # event_type -> [callbacks]

    def subscribe(self, event_type: str, callback):
        self.subscribers.setdefault(event_type, []).append(callback)

    def publish(self, event_type: str, key: str):
        """Publish invalidation event."""
        for cb in self.subscribers.get(event_type, []):
            cb(key)
        # Default: invalidate the key
        self.cache.delete(key)

    def on_patient_update(self, key):
        """Example: invalidate patient + related caches."""
        self.cache.delete(f"patient:{key}")
        self.cache.delete(f"patient:{key}:appointments")
        self.cache.delete(f"patient:{key}:visits")

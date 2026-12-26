"""Redis TTL and expiration policies."""
import fakeredis, time

def get_redis():
    return fakeredis.FakeRedis(decode_responses=True)

# ---------- TTL Commands ----------

def ttl_demo(r):
    """Basic TTL operations."""
    r.set("key:persistent", "forever")
    r.setex("key:temp", 60, "expires in 60s")
    r.set("key:withttl", "has ttl")
    r.expire("key:withttl", 30)

    return {
        "ttl_persistent": r.ttl("key:persistent"),      # -1 = no expiry
        "ttl_temp": r.ttl("key:temp"),                  # ~60
        "ttl_withttl": r.ttl("key:withttl"),            # ~30
        "pttl_temp": r.pttl("key:temp"),                # ms
        "persist_temp": r.persist("key:temp"),          # remove TTL
        "ttl_after_persist": r.ttl("key:temp"),         # -1 now
    }

# ---------- Expiration Policies ----------

def expiration_policies():
    """Redis expiration strategies."""
    return {
        "volatile_ttl": "only expire keys WITH ttl set",
        "allkeys_lru": "evict least recently used keys when memory full",
        "allkeys_lfu": "evict least frequently used keys",
        "allkeys_random": "evict random keys",
        "volatile_lru": "evict LRU among keys with TTL",
        "volatile_lfu": "evict LFU among keys with TTL",
        "volatile_random": "evict random among keys with TTL",
        "noeviction": "return error when memory full (default)",
    }

# ---------- TTL Patterns ----------

class SessionStore:
    """Session store with TTL — sliding expiration."""

    SESSION_TTL = 1800  # 30 min

    def __init__(self, r):
        self.r = r

    def create_session(self, session_id: str, user_id: str) -> bool:
        key = f"session:{session_id}"
        self.r.hset(key, mapping={"user_id": user_id})
        self.r.expire(key, self.SESSION_TTL)
        return True

    def get_session(self, session_id: str) -> dict | None:
        key = f"session:{session_id}"
        data = self.r.hgetall(key)
        if not data: return None
        # Sliding expiration — refresh TTL on access
        self.r.expire(key, self.SESSION_TTL)
        return data

    def destroy_session(self, session_id: str):
        self.r.delete(f"session:{session_id}")

class RateLimitWindow:
    """Fixed window rate limiter using TTL."""

    def __init__(self, r, limit: int, window_seconds: int):
        self.r = r
        self.limit = limit
        self.window = window_seconds

    def is_allowed(self, key: str) -> bool:
        """Fixed window: counter resets each window."""
        window_key = f"ratelimit:{key}:{int(time.time()) // self.window}"
        count = self.r.incr(window_key)
        if count == 1:
            self.r.expire(window_key, self.window)
        return count <= self.limit

class IdempotencyStore:
    """Idempotency keys with TTL."""

    def __init__(self, r, ttl: int = 86400):
        self.r = r
        self.ttl = ttl

    def check_and_set(self, key: str, result: str) -> bool:
        """Returns True if key is new (first request), False if duplicate."""
        # SET NX = set only if not exists
        return self.r.set(f"idem:{key}", result, nx=True, ex=self.ttl)

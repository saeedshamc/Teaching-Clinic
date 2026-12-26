"""Distributed rate limiting with Redis."""
import fakeredis, time

def get_redis():
    return fakeredis.FakeRedis(decode_responses=True)

# ---------- Fixed Window ----------

class FixedWindowLimiter:
    """Fixed window counter with Redis."""

    def __init__(self, r, limit: int, window_seconds: int):
        self.r = r
        self.limit = limit
        self.window = window_seconds

    def is_allowed(self, key: str) -> bool:
        window_id = int(time.time()) // self.window
        redis_key = f"rl:{key}:{window_id}"
        count = self.r.incr(redis_key)
        if count == 1:
            self.r.expire(redis_key, self.window)
        return count <= self.limit

# ---------- Sliding Window (sorted set) ----------

class SlidingWindowLimiter:
    """Sliding window using Redis sorted set."""

    def __init__(self, r, limit: int, window_seconds: int):
        self.r = r
        self.limit = limit
        self.window = window_seconds

    def is_allowed(self, key: str) -> bool:
        now = time.time()
        window_start = now - self.window
        redis_key = f"rl:sliding:{key}"
        # Remove old entries
        self.r.zremrangebyscore(redis_key, 0, window_start)
        # Count current
        count = self.r.zcard(redis_key)
        if count >= self.limit:
            return False
        # Add current request
        self.r.zadd(redis_key, {f"{now}-{time.perf_counter_ns()}": now})
        self.r.expire(redis_key, self.window)
        return True

# ---------- Token Bucket ----------

class TokenBucketLimiter:
    """Token bucket with Redis."""

    def __init__(self, r, capacity: int, refill_rate: float):
        self.r = r
        self.capacity = capacity
        self.refill_rate = refill_rate

    def is_allowed(self, key: str) -> bool:
        now = time.time()
        redis_key = f"rl:bucket:{key}"
        # Get or init bucket
        data = self.r.hgetall(redis_key)
        if not data:
            tokens = self.capacity
            last = now
        else:
            tokens = float(data.get("tokens", self.capacity))
            last = float(data.get("last", now))
        # Refill
        elapsed = now - last
        tokens = min(self.capacity, tokens + elapsed * self.refill_rate)
        if tokens < 1:
            # Save state and deny
            self.r.hset(redis_key, mapping={"tokens": str(tokens), "last": str(now)})
            self.r.expire(redis_key, 3600)
            return False
        tokens -= 1
        self.r.hset(redis_key, mapping={"tokens": str(tokens), "last": str(now)})
        self.r.expire(redis_key, 3600)
        return True

# ---------- Lua Script (atomic) ----------

SLIDING_WINDOW_LUA = """
local key = KEYS[1]
local limit = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local now = tonumber(ARGV[3])

-- Remove old entries
redis.call('ZREMRANGEBYSCORE', key, 0, now - window)
-- Count current
local count = redis.call('ZCARD', key)
if count >= limit then
    return 0
end
-- Add current
redis.call('ZADD', key, now, now)
redis.call('EXPIRE', key, window)
return 1
"""

class AtomicSlidingWindow:
    """Sliding window with lock for atomicity.

    Production: use the SLIDING_WINDOW_LUA script with r.eval() for true
    atomicity (fakeredis does not support Lua — this uses a SET NX lock
    to serialize check-and-add across processes)."""

    def __init__(self, r, limit: int, window_seconds: int):
        self.r = r
        self.limit = limit
        self.window = window_seconds
        self._lock_ttl = 5

    def is_allowed(self, key: str) -> bool:
        redis_key = f"rl:atomic:{key}"
        lock_key = f"{redis_key}:lock"
        # Acquire lock (SET NX) — only one process checks at a time
        if not self.r.set(lock_key, "1", nx=True, ex=self._lock_ttl):
            return False  # another process is checking
        try:
            now = time.time()
            window_start = now - self.window
            self.r.zremrangebyscore(redis_key, 0, window_start)
            count = self.r.zcard(redis_key)
            if count >= self.limit:
                return False
            self.r.zadd(redis_key, {f"{now}-{time.perf_counter_ns()}": now})
            self.r.expire(redis_key, self.window)
            return True
        finally:
            self.r.delete(lock_key)

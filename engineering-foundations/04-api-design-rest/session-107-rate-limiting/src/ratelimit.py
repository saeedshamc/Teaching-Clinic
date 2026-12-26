"""Rate limiting algorithms: fixed window, sliding window, token bucket."""
import time
from collections import defaultdict, deque

# ---------- Fixed Window ----------

class FixedWindowRateLimiter:
    """Simple fixed window counter."""

    def __init__(self, limit: int, window_seconds: int):
        self.limit = limit
        self.window = window_seconds
        self._counts: dict[str, tuple[int, int]] = {}  # key -> (count, window_start)

    def is_allowed(self, key: str) -> bool:
        now = int(time.time())
        window_start = now - (now % self.window)
        count, start = self._counts.get(key, (0, window_start))
        if start != window_start:
            count = 0  # new window
        if count >= self.limit:
            return False
        self._counts[key] = (count + 1, window_start)
        return True

# ---------- Sliding Window (log) ----------

class SlidingWindowRateLimiter:
    """Sliding window using request log."""

    def __init__(self, limit: int, window_seconds: int):
        self.limit = limit
        self.window = window_seconds
        self._requests: dict[str, deque] = defaultdict(deque)

    def is_allowed(self, key: str) -> bool:
        now = time.time()
        dq = self._requests[key]
        # Remove expired
        while dq and dq[0] < now - self.window:
            dq.popleft()
        if len(dq) >= self.limit:
            return False
        dq.append(now)
        return True

    def remaining(self, key: str) -> int:
        now = time.time()
        dq = self._requests[key]
        while dq and dq[0] < now - self.window:
            dq.popleft()
        return max(0, self.limit - len(dq))

# ---------- Token Bucket ----------

class TokenBucketRateLimiter:
    """Token bucket algorithm — allows bursts."""

    def __init__(self, capacity: int, refill_rate: float):
        """capacity: max tokens, refill_rate: tokens per second."""
        self.capacity = capacity
        self.refill_rate = refill_rate
        self._buckets: dict[str, dict] = {}

    def is_allowed(self, key: str) -> bool:
        now = time.time()
        if key not in self._buckets:
            self._buckets[key] = {"tokens": self.capacity, "last": now}
        bucket = self._buckets[key]
        # Refill
        elapsed = now - bucket["last"]
        bucket["tokens"] = min(self.capacity, bucket["tokens"] + elapsed * self.refill_rate)
        bucket["last"] = now
        if bucket["tokens"] >= 1:
            bucket["tokens"] -= 1
            return True
        return False

    def tokens_remaining(self, key: str) -> float:
        now = time.time()
        bucket = self._buckets.get(key, {"tokens": self.capacity, "last": now})
        elapsed = now - bucket["last"]
        return min(self.capacity, bucket["tokens"] + elapsed * self.refill_rate)

# ---------- Rate Limit Headers ----------

def rate_limit_headers(limiter, key: str, limit: int, window: int) -> dict:
    """Generate standard rate limit headers."""
    remaining = limiter.remaining(key) if hasattr(limiter, 'remaining') else limit
    reset_at = int(time.time()) + window
    return {
        "X-RateLimit-Limit": str(limit),
        "X-RateLimit-Remaining": str(remaining),
        "X-RateLimit-Reset": str(reset_at),
        "Retry-After": str(window),
    }

# ---------- Tiered Rate Limiting ----------

class TieredRateLimiter:
    """Different limits per user tier."""

    TIERS = {
        "free": {"limit": 100, "window": 3600},
        "pro": {"limit": 1000, "window": 3600},
        "enterprise": {"limit": 10000, "window": 3600},
    }

    def __init__(self):
        self._limiters: dict[str, SlidingWindowRateLimiter] = {}

    def _get_limiter(self, tier: str) -> SlidingWindowRateLimiter:
        if tier not in self._limiters:
            cfg = self.TIERS.get(tier, self.TIERS["free"])
            self._limiters[tier] = SlidingWindowRateLimiter(cfg["limit"], cfg["window"])
        return self._limiters[tier]

    def is_allowed(self, user_id: str, tier: str = "free") -> bool:
        return self._get_limiter(tier).is_allowed(user_id)

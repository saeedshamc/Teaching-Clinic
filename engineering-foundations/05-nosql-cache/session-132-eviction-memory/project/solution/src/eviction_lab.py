"""Redis eviction policies & memory management."""
import fakeredis, time

EVICTION_POLICIES = [
    "noeviction", "allkeys-lru", "allkeys-lfu", "allkeys-random",
    "volatile-lru", "volatile-lfu", "volatile-random", "volatile-ttl",
]

class MemorySimulator:
    """Simulate Redis memory + eviction behavior."""

    def __init__(self, maxmemory_mb: int = 100, policy: str = "noeviction"):
        self.maxmemory = maxmemory_mb * 1024 * 1024  # bytes
        self.policy = policy
        self.data = {}  # key -> {value, size, ttl, last_access, access_count}
        self.evicted_keys = []

    def _size_of(self, key: str, value) -> int:
        return len(key.encode()) + len(str(value).encode()) + 64  # overhead

    def set(self, key: str, value, ttl: int = None):
        """SET key value — evicts if needed."""
        if self.policy == "noeviction" and self._total_size() + self._size_of(key, value) > self.maxmemory:
            raise MemoryError("OOM command not allowed when used memory > 'maxmemory'")

        self.data[key] = {
            "value": value,
            "size": self._size_of(key, value),
            "ttl": ttl,
            "last_access": time.time(),
            "access_count": 0,
        }
        self._evict_if_needed()

    def get(self, key: str):
        """GET — updates access stats."""
        if key not in self.data:
            return None
        entry = self.data[key]
        entry["last_access"] = time.time()
        entry["access_count"] += 1
        return entry["value"]

    def _total_size(self) -> int:
        return sum(e["size"] for e in self.data.values())

    def _evict_if_needed(self):
        """Evict keys until under maxmemory."""
        while self._total_size() > self.maxmemory:
            victim = self._pick_victim()
            if victim is None:
                break
            del self.data[victim]
            self.evicted_keys.append(victim)

    def _pick_victim(self) -> str | None:
        """Pick key to evict based on policy."""
        candidates = self._get_candidates()
        if not candidates:
            return None

        if "lru" in self.policy:
            return min(candidates, key=lambda k: self.data[k]["last_access"])
        elif "lfu" in self.policy:
            return min(candidates, key=lambda k: self.data[k]["access_count"])
        elif "ttl" in self.policy:
            # Evict soonest-to-expire
            ttl_keys = [k for k in candidates if self.data[k]["ttl"]]
            if ttl_keys:
                return min(ttl_keys, key=lambda k: self.data[k]["ttl"])
            return candidates[0]
        else:  # random
            import random
            return random.choice(candidates)

    def _get_candidates(self) -> list[str]:
        """Keys eligible for eviction based on policy."""
        if self.policy.startswith("allkeys"):
            return list(self.data.keys())
        elif self.policy.startswith("volatile"):
            return [k for k, e in self.data.items() if e["ttl"]]
        return []

# ---------- Memory analysis ----------

def estimate_memory_usage(keys: list[dict]) -> dict:
    """Estimate memory for key-value pairs."""
    total = 0
    for item in keys:
        key_size = len(item["key"].encode())
        value_size = len(str(item["value"]).encode())
        overhead = 64  # redisObject + dictEntry + sds overhead
        total += key_size + value_size + overhead
    return {
        "total_bytes": total,
        "total_mb": total / (1024 * 1024),
        "per_key_avg": total / len(keys) if keys else 0,
    }

def recommend_policy(workload: str) -> str:
    """Recommend eviction policy for workload type."""
    recommendations = {
        "cache": "allkeys-lru",       # general cache
        "session": "allkeys-lru",     # sessions expire naturally
        "queue": "noeviction",        # don't lose queue items
        "leaderboard": "volatile-lru", # only evict TTL'd keys
        "rate_limit": "noeviction",   # don't lose counters
    }
    return recommendations.get(workload, "allkeys-lru")

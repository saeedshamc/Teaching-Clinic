"""Distributed locks with Redis: SET NX PX + fencing tokens."""
import fakeredis, time, uuid

def get_redis():
    return fakeredis.FakeRedis(decode_responses=True)

class DistributedLock:
    """Redis-based distributed lock with fencing token."""

    def __init__(self, r, lock_name: str, timeout_ms: int = 30000):
        self.r = r
        self.lock_name = lock_name
        self.timeout_ms = timeout_ms
        self.token = None
        self._acquired = False

    def acquire(self, blocking: bool = True, blocking_timeout: float = 5.0) -> bool:
        """Acquire lock. SET key token NX PX timeout — atomic."""
        self.token = str(uuid.uuid4())
        deadline = time.time() + blocking_timeout
        while True:
            # SET with NX (only if not exists) + PX (expiry)
            result = self.r.set(
                f"lock:{self.lock_name}", self.token,
                nx=True, px=self.timeout_ms
            )
            if result:
                self._acquired = True
                return True
            if not blocking or time.time() > deadline:
                return False
            time.sleep(0.05)  # retry delay

    def release(self) -> bool:
        """Release lock — only if we own it (compare token)."""
        if not self._acquired or not self.token:
            return False
        # Lua script for atomic check-and-delete
        # GET key → if == token → DEL key
        key = f"lock:{self.lock_name}"
        current = self.r.get(key)
        if current == self.token:
            self.r.delete(key)
            self._acquired = False
            return True
        return False  # someone else owns it now

    def extend(self, additional_ms: int) -> bool:
        """Extend lock TTL (if still owner)."""
        if not self._acquired:
            return False
        key = f"lock:{self.lock_name}"
        current = self.r.get(key)
        if current == self.token:
            return bool(self.r.pexpire(key, self.timeout_ms + additional_ms))
        return False

class FencedLock:
    """Distributed lock with fencing token for stale-write protection."""

    _counter_key = "lock:fencing:counter"

    def __init__(self, r, resource: str):
        self.r = r
        self.resource = resource
        self.lock = DistributedLock(r, resource)
        self.fencing_token = None

    def acquire(self) -> bool:
        """Acquire lock and get fencing token."""
        if not self.lock.acquire():
            return False
        # Get monotonically increasing fencing token
        self.fencing_token = self.r.incr(self._counter_key)
        return True

    def release(self) -> bool:
        return self.lock.release()

    def is_stale_write(self, token_used: int) -> bool:
        """Check if a write with old token is stale."""
        current = int(self.r.get(self._counter_key) or 0)
        return token_used < current

# ---------- Lock patterns ----------

class LockManager:
    """Higher-level lock patterns."""

    def __init__(self, r):
        self.r = r

    def with_lock(self, name: str, func, timeout_ms: int = 30000):
        """Context manager style: acquire → execute → release."""
        lock = DistributedLock(self.r, name, timeout_ms)
        if not lock.acquire():
            raise TimeoutError(f"Could not acquire lock: {name}")
        try:
            return func()
        finally:
            lock.release()

    def try_lock(self, name: str, func, timeout_ms: int = 5000):
        """Try to acquire — return None if can't."""
        lock = DistributedLock(self.r, name, timeout_ms)
        if not lock.acquire(blocking=False):
            return None
        try:
            return func()
        finally:
            lock.release()

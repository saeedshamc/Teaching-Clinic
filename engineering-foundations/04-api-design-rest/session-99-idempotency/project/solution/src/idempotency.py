"""Idempotency keys and safe retry logic for REST APIs."""
import hashlib, json, time
from dataclasses import dataclass

# ---------- Idempotency Key Store ----------

@dataclass
class IdempotentResult:
    status_code: int
    body: dict
    stored_at: float

class IdempotencyStore:
    """In-memory store for idempotency keys (use Redis in production)."""

    TTL = 86400  # 24h

    def __init__(self):
        self._store: dict[str, IdempotentResult] = {}

    def _key(self, key: str, endpoint: str) -> str:
        return f"{endpoint}:{key}"

    def get(self, key: str, endpoint: str):
        k = self._key(key, endpoint)
        r = self._store.get(k)
        if r and time.time() - r.stored_at < self.TTL:
            return r
        if r: del self._store[k]  # expired
        return None

    def set(self, key: str, endpoint: str, status_code: int, body: dict):
        self._store[self._key(key, endpoint)] = IdempotentResult(
            status_code, body, time.time())

    def cleanup(self):
        now = time.time()
        expired = [k for k, v in self._store.items() if now - v.stored_at > self.TTL]
        for k in expired: del self._store[k]

# ---------- Idempotent Request Handler ----------

class IdempotentAPI:
    """Wrapper that makes POST/PUT requests idempotent."""

    def __init__(self):
        self.store = IdempotencyStore()
        self.processed = []  # track actual processing for tests

    def handle(self, method: str, endpoint: str, idempotency_key: str | None,
               payload: dict, handler):
        """Handle request with idempotency. handler(payload) -> (status, body)."""
        # Only POST/PUT/PATCH need idempotency; GET/DELETE are naturally idempotent
        if method in ("GET", "DELETE", "HEAD"):
            return handler(payload)

        if not idempotency_key:
            # No key → process normally (client's responsibility)
            return handler(payload)

        # Check if already processed
        cached = self.store.get(idempotency_key, endpoint)
        if cached:
            return cached.status_code, cached.body, {"Idempotent-Replay": "true"}

        # Process
        status, body = handler(payload)
        if 200 <= status < 300:  # only cache successes
            self.store.set(idempotency_key, endpoint, status, body)
        self.processed.append(idempotency_key)
        return status, body, {}

# ---------- Retry Logic ----------

RETRYABLE_STATUS = {408, 429, 500, 502, 503, 504}

def should_retry(status_code: int, attempt: int, max_retries: int = 3) -> bool:
    """Decide if a request should be retried."""
    if attempt >= max_retries: return False
    return status_code in RETRYABLE_STATUS

def retry_after_seconds(response_headers: dict) -> float:
    """Parse Retry-After header (seconds or HTTP-date)."""
    ra = response_headers.get("Retry-After") or response_headers.get("retry-after")
    if not ra: return 1.0
    try: return float(ra)
    except ValueError: return 1.0  # HTTP-date → fallback

def backoff_delay(attempt: int, base: float = 0.5, max_delay: float = 30.0) -> float:
    """Exponential backoff with jitter."""
    import random
    delay = min(base * (2 ** attempt), max_delay)
    return delay * (0.5 + random.random() * 0.5)  # jitter

def is_idempotent_method(method: str) -> bool:
    """HTTP methods that are safe to retry."""
    return method.upper() in {"GET", "HEAD", "PUT", "DELETE", "OPTIONS"}

"""API key management, scopes, and abuse prevention."""
import secrets, hashlib, hmac, time, json
import fakeredis
from dataclasses import dataclass
from enum import Enum

class Scope(Enum):
    READ = "read"
    WRITE = "write"
    DELETE = "delete"
    ADMIN = "admin"
    PUBLIC = "public"

@dataclass
class APIKey:
    key_id: str
    key_hash: str
    name: str
    scopes: list[str]
    rate_limit: int = 1000  # requests per hour
    expires_at: float = None
    created_at: float = None
    last_used: float = None
    is_active: bool = True

class APIKeyManager:
    """Manage API keys with scopes and rate limiting."""

    def __init__(self, redis_client=None):
        self.redis = redis_client or fakeredis.FakeRedis(decode_responses=True)
        self.keys = {}  # key_id -> APIKey

    def generate_key(self, name: str, scopes: list[str] = None,
                     rate_limit: int = 1000, ttl_hours: int = None) -> tuple[str, str]:
        """Generate new API key. Returns (key_id, raw_key)."""
        key_id = f"key_{secrets.token_hex(8)}"
        raw_key = f"sk_{secrets.token_urlsafe(32)}"
        key_hash = hashlib.sha256(raw_key.encode()).hexdigest()

        expires_at = time.time() + (ttl_hours * 3600) if ttl_hours else None

        api_key = APIKey(
            key_id=key_id,
            key_hash=key_hash,
            name=name,
            scopes=scopes or ["read"],
            rate_limit=rate_limit,
            expires_at=expires_at,
            created_at=time.time(),
            is_active=True,
        )
        self.keys[key_id] = api_key
        # Store in Redis for distributed access
        self.redis.hset(f"apikey:{key_id}", mapping={
            "hash": key_hash,
            "name": name,
            "scopes": json.dumps(scopes or ["read"]),
            "rate_limit": str(rate_limit),
            "expires": str(expires_at or 0),
            "active": "1",
        })
        return key_id, raw_key

    def validate_key(self, raw_key: str) -> APIKey | None:
        """Validate API key and return key info."""
        key_hash = hashlib.sha256(raw_key.encode()).hexdigest()
        # Find key by hash
        for key_id, api_key in self.keys.items():
            if api_key.key_hash == key_hash:
                if not api_key.is_active:
                    return None
                if api_key.expires_at and time.time() > api_key.expires_at:
                    return None
                api_key.last_used = time.time()
                return api_key
        return None

    def check_scope(self, api_key: APIKey, required_scope: str) -> bool:
        """Check if API key has required scope."""
        if "admin" in api_key.scopes:
            return True
        return required_scope in api_key.scopes

    def check_rate_limit(self, api_key: APIKey) -> bool:
        """Check if API key is within rate limit."""
        # Simple in-memory rate limiting (use Redis in production)
        key = f"ratelimit:{api_key.key_id}:{int(time.time() // 3600)}"
        current = int(self.redis.get(key) or 0)
        if current >= api_key.rate_limit:
            return False
        self.redis.incr(key)
        self.redis.expire(key, 3600)
        return True

    def revoke_key(self, key_id: str) -> bool:
        """Revoke API key."""
        if key_id in self.keys:
            self.keys[key_id].is_active = False
            self.redis.hset(f"apikey:{key_id}", "active", "0")
            return True
        return False

    def rotate_key(self, key_id: str) -> tuple[str, str] | None:
        """Rotate API key — generate new, revoke old."""
        old_key = self.keys.get(key_id)
        if not old_key:
            return None
        # Generate new key with same settings
        new_id, new_raw = self.generate_key(
            name=old_key.name,
            scopes=old_key.scopes,
            rate_limit=old_key.rate_limit,
            ttl_hours=int((old_key.expires_at - time.time()) / 3600) if old_key.expires_at else None,
        )
        # Revoke old
        self.revoke_key(key_id)
        return new_id, new_raw

class AbuseDetector:
    """Detect API abuse patterns."""

    def __init__(self, redis_client=None):
        self.redis = redis_client or fakeredis.FakeRedis(decode_responses=True)

    def track_request(self, key_id: str, endpoint: str, ip: str):
        """Track API request for abuse detection."""
        now = int(time.time())
        hour_bucket = now // 3600
        # Track per key per endpoint
        self.redis.zincrby(f"usage:{key_id}:{endpoint}", 1, hour_bucket)
        # Track per IP
        self.redis.zincrby(f"ip_usage:{ip}", 1, hour_bucket)

    def detect_anomalies(self, key_id: str) -> list[str]:
        """Detect suspicious usage patterns."""
        anomalies = []
        now = int(time.time())
        hour_bucket = now // 3600

        # Check request rate
        for endpoint_key in self.redis.scan_iter(f"usage:{key_id}:*"):
            count = self.redis.zcount(endpoint_key, hour_bucket, hour_bucket)
            if count > 10000:  # >10k requests/hour
                anomalies.append(f"High request rate on {endpoint_key}: {count}/hour")

        # Check for scanning behavior (many different endpoints)
        endpoints = set()
        for key in self.redis.scan_iter(f"usage:{key_id}:*"):
            endpoint = key.split(":")[-1]
            endpoints.add(endpoint)
        if len(endpoints) > 50:
            anomalies.append(f"Endpoint scanning detected: {len(endpoints)} unique endpoints")

        return anomalies

class ScopeEnforcer:
    """Enforce API scopes on endpoints."""

    # Endpoint → required scope mapping
    ENDPOINT_SCOPES = {
        "GET /api/patients": "read",
        "POST /api/patients": "write",
        "DELETE /api/patients": "delete",
        "GET /api/admin/users": "admin",
        "POST /api/admin/config": "admin",
    }

    @staticmethod
    def get_required_scope(method: str, path: str) -> str | None:
        """Get required scope for endpoint."""
        key = f"{method.upper()} {path}"
        # Try exact match first
        if key in ScopeEnforcer.ENDPOINT_SCOPES:
            return ScopeEnforcer.ENDPOINT_SCOPES[key]
        # Try pattern match
        for pattern, scope in ScopeEnforcer.ENDPOINT_SCOPES.items():
            if path.startswith(pattern.split(" ", 1)[1].rsplit("/", 1)[0]):
                return scope
        return None  # No scope required (public)

    @staticmethod
    def check_access(api_key_scopes: list[str], method: str, path: str) -> tuple[bool, str]:
        """Check if API key scopes allow access."""
        required = ScopeEnforcer.get_required_scope(method, path)
        if not required:
            return True, "public_endpoint"
        if "admin" in api_key_scopes:
            return True, "admin_scope"
        if required in api_key_scopes:
            return True, f"has_{required}"
        return False, f"missing_{required}_scope"

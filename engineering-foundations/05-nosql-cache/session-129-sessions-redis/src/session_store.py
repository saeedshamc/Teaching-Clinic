"""Redis-backed session store."""
import fakeredis, json, time, uuid, secrets, base64

class SessionStore:
    """Redis session store — hash per session, TTL for expiry."""

    def __init__(self, r, prefix: str = "sess:", ttl_seconds: int = 3600):
        self.r = r
        self.prefix = prefix
        self.ttl = ttl_seconds

    def _key(self, session_id: str) -> str:
        return f"{self.prefix}{session_id}"

    def create(self, user_id: str, data: dict = None) -> str:
        """Create new session, return session ID."""
        sid = secrets.token_urlsafe(32)
        session = {
            "user_id": user_id,
            "created_at": time.time(),
            "data": json.dumps(data or {}),
        }
        key = self._key(sid)
        self.r.hset(key, mapping=session)
        self.r.expire(key, self.ttl)  # sliding expiry
        return sid

    def get(self, session_id: str) -> dict:
        """Get session data, or None if expired."""
        key = self._key(session_id)
        data = self.r.hgetall(key)
        if not data:
            return None
        # Refresh TTL on access (sliding sessions)
        self.r.expire(key, self.ttl)
        return {
            "user_id": data.get("user_id"),
            "created_at": float(data.get("created_at", 0)),
            "data": json.loads(data.get("data", "{}")),
        }

    def update(self, session_id: str, data: dict) -> bool:
        """Update session data."""
        key = self._key(session_id)
        if not self.r.exists(key):
            return False
        existing = self.r.hget(key, "data")
        merged = json.loads(existing or "{}")
        merged.update(data)
        self.r.hset(key, "data", json.dumps(merged))
        self.r.expire(key, self.ttl)
        return True

    def destroy(self, session_id: str) -> bool:
        """Delete session."""
        return bool(self.r.delete(self._key(session_id)))

    def destroy_all_for_user(self, user_id: str) -> int:
        """Destroy all sessions for a user (logout everywhere)."""
        count = 0
        for key in self.r.scan_iter(f"{self.prefix}*"):
            if self.r.hget(key, "user_id") == user_id:
                self.r.delete(key)
                count += 1
        return count

    def touch(self, session_id: str) -> bool:
        """Extend session TTL without modifying data."""
        key = self._key(session_id)
        if not self.r.exists(key):
            return False
        return bool(self.r.expire(key, self.ttl))

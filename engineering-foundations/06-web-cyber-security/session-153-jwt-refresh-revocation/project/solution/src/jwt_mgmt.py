"""JWT refresh tokens and revocation management."""
import json, hmac, hashlib, base64, time, secrets
import fakeredis

class JWTManager:
    """JWT lifecycle management — access + refresh tokens."""

    def __init__(self, secret: bytes, redis_client=None):
        self.secret = secret
        self.redis = redis_client or fakeredis.FakeRedis(decode_responses=True)

    def _b64e(self, data: bytes) -> str:
        return base64.urlsafe_b64encode(data).decode().rstrip("=")

    def _b64d(self, data: str) -> bytes:
        padding = 4 - len(data) % 4
        if padding != 4:
            data += "=" * padding
        return base64.urlsafe_b64decode(data)

    def _sign(self, message: str) -> str:
        sig = hmac.new(self.secret, message.encode(), hashlib.sha256).digest()
        return self._b64e(sig)

    def create_access_token(self, user_id: str, role: str = "user",
                            ttl: int = 900) -> str:  # 15 min default
        """Create short-lived access token."""
        now = int(time.time())
        header = {"alg": "HS256", "typ": "JWT"}
        payload = {
            "sub": user_id,
            "role": role,
            "type": "access",
            "iat": now,
            "exp": now + ttl,
            "jti": secrets.token_urlsafe(16),
        }
        h = self._b64e(json.dumps(header).encode())
        p = self._b64e(json.dumps(payload).encode())
        message = f"{h}.{p}"
        sig = self._sign(message)
        return f"{message}.{sig}"

    def create_refresh_token(self, user_id: str, ttl: int = 604800) -> str:
        """Create long-lived refresh token (7 days)."""
        now = int(time.time())
        header = {"alg": "HS256", "typ": "JWT"}
        payload = {
            "sub": user_id,
            "type": "refresh",
            "iat": now,
            "exp": now + ttl,
            "jti": secrets.token_urlsafe(16),
        }
        h = self._b64e(json.dumps(header).encode())
        p = self._b64e(json.dumps(payload).encode())
        message = f"{h}.{p}"
        sig = self._sign(message)
        token = f"{message}.{sig}"

        # Store refresh token in Redis for revocation
        self.redis.set(f"refresh:{payload['jti']}", user_id, ex=ttl)
        return token

    def verify_token(self, token: str) -> dict | None:
        """Verify JWT signature and expiry."""
        try:
            h, p, s = token.split(".")
            message = f"{h}.{p}"
            expected_sig = self._sign(message)
            if not hmac.compare_digest(s, expected_sig):
                return None
            payload = json.loads(self._b64d(p + "=="))
            if time.time() > payload.get("exp", 0):
                return None
            # Check if token is revoked
            if self.is_revoked(payload.get("jti", "")):
                return None
            return payload
        except Exception:
            return None

    def is_revoked(self, jti: str) -> bool:
        """Check if token is revoked."""
        return self.redis.exists(f"revoked:{jti}") > 0

    def revoke_token(self, jti: str, ttl: int = 3600) -> bool:
        """Revoke a token by JTI."""
        self.redis.set(f"revoked:{jti}", "1", ex=ttl)
        return True

    def revoke_all_user_tokens(self, user_id: str) -> int:
        """Revoke all tokens for a user (logout everywhere)."""
        count = 0
        # Find all refresh tokens for user
        for key in self.redis.scan_iter(f"refresh:*"):
            if self.redis.get(key) == user_id:
                jti = key.split(":")[1]
                self.redis.delete(key)
                self.redis.set(f"revoked:{jti}", "1", ex=86400)
                count += 1
        return count

    def refresh_access_token(self, refresh_token: str) -> dict:
        """Exchange refresh token for new access token."""
        payload = self.verify_token(refresh_token)
        if not payload or payload.get("type") != "refresh":
            return {"error": "Invalid refresh token"}

        # Check if refresh token is still valid in store
        jti = payload.get("jti")
        if not self.redis.exists(f"refresh:{jti}"):
            return {"error": "Refresh token revoked"}

        # Rotate refresh token (one-time use)
        self.redis.delete(f"refresh:{jti}")
        self.redis.set(f"revoked:{jti}", "1", ex=86400)

        # Issue new tokens
        new_access = self.create_access_token(payload["sub"], ttl=900)
        new_refresh = self.create_refresh_token(payload["sub"], ttl=604800)

        return {
            "access_token": new_access,
            "refresh_token": new_refresh,
            "token_type": "Bearer",
            "expires_in": 900,
        }

class TokenBlacklist:
    """Token blacklist for immediate revocation."""

    def __init__(self, redis_client=None):
        self.redis = redis_client or fakeredis.FakeRedis(decode_responses=True)

    def add(self, token_id: str, ttl: int = 3600):
        """Add token to blacklist."""
        self.redis.set(f"blacklist:{token_id}", "1", ex=ttl)

    def is_blacklisted(self, token_id: str) -> bool:
        return self.redis.exists(f"blacklist:{token_id}") > 0

    def remove(self, token_id: str):
        self.redis.delete(f"blacklist:{token_id}")

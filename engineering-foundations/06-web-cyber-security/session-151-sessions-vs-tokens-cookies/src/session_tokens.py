"""Sessions vs Tokens vs Cookies — comparison and implementation."""
import secrets, hashlib, hmac, json, time, base64
from dataclasses import dataclass
from enum import Enum

class AuthMethod(Enum):
    SESSION_COOKIE = "session_cookie"
    JWT_TOKEN = "jwt_token"
    OPAQUE_TOKEN = "opaque_token"
    API_KEY = "api_key"

@dataclass
class CookieConfig:
    name: str
    http_only: bool = True
    secure: bool = True
    same_site: str = "Strict"  # Strict, Lax, None
    max_age: int = 3600
    path: str = "/"
    domain: str = None

class SessionStore:
    """Server-side session storage."""

    def __init__(self):
        self.sessions = {}  # session_id -> {data, expires}

    def create(self, data: dict, ttl: int = 3600) -> str:
        sid = secrets.token_urlsafe(32)
        self.sessions[sid] = {
            "data": data,
            "expires": time.time() + ttl,
        }
        return sid

    def get(self, sid: str) -> dict | None:
        sess = self.sessions.get(sid)
        if not sess or time.time() > sess["expires"]:
            self.sessions.pop(sid, None)
            return None
        return sess["data"]

    def destroy(self, sid: str):
        self.sessions.pop(sid, None)

    def destroy_all_for_user(self, user_id: str) -> int:
        count = 0
        for sid, sess in list(self.sessions.items()):
            if sess["data"].get("user_id") == user_id:
                del self.sessions[sid]
                count += 1
        return count

class TokenManager:
    """JWT-like token management."""

    def __init__(self, secret_key: bytes):
        self.secret = secret_key

    def create_token(self, payload: dict, ttl: int = 3600) -> str:
        """Create signed token (simplified JWT)."""
        header = {"alg": "HS256", "typ": "JWT"}
        now = int(time.time())
        payload["iat"] = now
        payload["exp"] = now + ttl

        # Encode header + payload
        h = base64.urlsafe_b64encode(json.dumps(header).encode()).decode().rstrip("=")
        p = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip("=")
        message = f"{h}.{p}"

        # Sign
        sig = hmac.new(self.secret, message.encode(), hashlib.sha256).hexdigest()[:32]
        return f"{message}.{sig}"

    def verify_token(self, token: str) -> dict | None:
        """Verify token signature and expiry."""
        try:
            h, p, sig = token.split(".")
            message = f"{h}.{p}"
            expected = hmac.new(self.secret, message.encode(), hashlib.sha256).hexdigest()[:32]
            if not hmac.compare_digest(sig, expected):
                return None
            payload = json.loads(base64.urlsafe_b64decode(p + "=="))
            if time.time() > payload.get("exp", 0):
                return None
            return payload
        except (ValueError, json.JSONDecodeError):
            return None

class CookieManager:
    """Secure cookie management."""

    def __init__(self, config: CookieConfig):
        self.config = config

    def set_cookie_header(self, value: str) -> str:
        """Generate Set-Cookie header."""
        parts = [f"{self.config.name}={value}"]
        if self.config.http_only:
            parts.append("HttpOnly")
        if self.config.secure:
            parts.append("Secure")
        if self.config.same_site:
            parts.append(f"SameSite={self.config.same_site}")
        parts.append(f"Max-Age={self.config.max_age}")
        parts.append(f"Path={self.config.path}")
        if self.config.domain:
            parts.append(f"Domain={self.config.domain}")
        return "; ".join(parts)

    def parse_cookie_header(self, header: str) -> dict:
        """Parse Cookie header."""
        cookies = {}
        for part in header.split(";"):
            if "=" in part:
                k, v = part.strip().split("=", 1)
                cookies[k] = v
        return cookies

class AuthComparison:
    """Compare session vs token auth approaches."""

    @staticmethod
    def compare() -> dict:
        return {
            "session_cookie": {
                "storage": "server-side",
                "scalability": "requires shared session store",
                "revocation": "instant (delete session)",
                "size": "small cookie (just session ID)",
                "security": "HttpOnly+Secure+SameSite",
                "use_case": "traditional web apps",
            },
            "jwt_token": {
                "storage": "client-side (stateless)",
                "scalability": "no server state needed",
                "revocation": "hard (need blacklist or short expiry)",
                "size": "larger (contains claims)",
                "security": "signature verification",
                "use_case": "APIs, SPAs, microservices",
            },
            "opaque_token": {
                "storage": "server-side lookup",
                "scalability": "requires token store",
                "revocation": "instant (delete token)",
                "size": "small",
                "security": "random + server validation",
                "use_case": "API access tokens",
            },
        }

def detect_auth_issues(code: str) -> list[str]:
    """Detect authentication security issues."""
    issues = []
    code_lower = code.lower()
    # JWT in localStorage (XSS risk)
    if "localstorage" in code_lower and ("token" in code_lower or "jwt" in code_lower):
        issues.append("JWT in localStorage — vulnerable to XSS")
    # Missing HttpOnly
    if "cookie" in code_lower and "httponly" not in code_lower:
        issues.append("Cookie without HttpOnly flag")
    # Missing Secure
    if "cookie" in code_lower and "secure" not in code_lower:
        issues.append("Cookie without Secure flag")
    # Token in URL
    if "token" in code_lower and ("url" in code_lower or "query" in code_lower):
        issues.append("Token in URL — logged in server logs")
    return issues

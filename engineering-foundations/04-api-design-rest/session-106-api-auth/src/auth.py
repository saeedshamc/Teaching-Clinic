"""API authentication and authorization: JWT, API keys, RBAC."""
import hmac, hashlib, base64, json, time, uuid
from dataclasses import dataclass, field
from enum import Enum

# ---------- JWT (simplified, no external deps) ----------

def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()

def b64url_decode(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))

def jwt_sign(payload: dict, secret: str) -> str:
    """Create JWT (HS256)."""
    header = {"alg": "HS256", "typ": "JWT"}
    header_b64 = b64url_encode(json.dumps(header).encode())
    payload_b64 = b64url_encode(json.dumps(payload).encode())
    signing_input = f"{header_b64}.{payload_b64}"
    signature = hmac.new(secret.encode(), signing_input.encode(), hashlib.sha256).digest()
    sig_b64 = b64url_encode(signature)
    return f"{signing_input}.{sig_b64}"

def jwt_verify(token: str, secret: str) -> dict | None:
    """Verify JWT and return payload, or None if invalid."""
    try:
        parts = token.split(".")
        if len(parts) != 3: return None
        header_b64, payload_b64, sig_b64 = parts
        signing_input = f"{header_b64}.{payload_b64}"
        expected_sig = hmac.new(secret.encode(), signing_input.encode(), hashlib.sha256).digest()
        actual_sig = b64url_decode(sig_b64)
        if not hmac.compare_digest(expected_sig, actual_sig): return None
        payload = json.loads(b64url_decode(payload_b64))
        # Check expiry
        if "exp" in payload and payload["exp"] < time.time(): return None
        return payload
    except Exception:
        return None

# ---------- API Keys ----------

@dataclass
class APIKey:
    key: str
    client_name: str
    scopes: list[str]
    active: bool = True
    created_at: float = field(default_factory=time.time)
    last_used: float | None = None

class APIKeyManager:
    """Manage API keys for machine-to-machine auth."""

    def __init__(self):
        self.keys: dict[str, APIKey] = {}

    def create(self, client_name: str, scopes: list[str]) -> APIKey:
        key_str = f"ak_{uuid.uuid4().hex}"
        ak = APIKey(key=key_str, client_name=client_name, scopes=scopes)
        self.keys[key_str] = ak
        return ak

    def verify(self, key: str) -> APIKey | None:
        ak = self.keys.get(key)
        if ak and ak.active:
            ak.last_used = time.time()
            return ak
        return None

    def revoke(self, key: str) -> bool:
        if key in self.keys:
            self.keys[key].active = False
            return True
        return False

    def has_scope(self, key: str, scope: str) -> bool:
        ak = self.keys.get(key)
        return ak is not None and ak.active and (scope in ak.scopes or "*" in ak.scopes)

# ---------- RBAC ----------

class Role(Enum):
    ADMIN = "admin"
    DOCTOR = "doctor"
    NURSE = "nurse"
    PATIENT = "patient"
    VIEWER = "viewer"

PERMISSIONS = {
    Role.ADMIN: {"patients:*", "doctors:*", "appointments:*", "reports:*", "settings:*"},
    Role.DOCTOR: {"patients:read", "patients:write", "appointments:*", "reports:read"},
    Role.NURSE: {"patients:read", "appointments:read", "appointments:write"},
    Role.PATIENT: {"patients:read:self", "appointments:read:self", "appointments:write:self"},
    Role.VIEWER: {"patients:read", "appointments:read"},
}

def has_permission(role: Role, resource: str, action: str, is_self: bool = False) -> bool:
    """Check if role has permission for resource:action."""
    perms = PERMISSIONS.get(role, set())
    # Check exact match
    if f"{resource}:{action}" in perms: return True
    # Check wildcard
    if f"{resource}:*" in perms: return True
    # Check self-scoped
    if is_self and f"{resource}:{action}:self" in perms: return True
    return False

# ---------- Auth middleware ----------

class AuthMiddleware:
    """Authenticate and authorize API requests."""

    def __init__(self, jwt_secret: str):
        self.jwt_secret = jwt_secret
        self.api_keys = APIKeyManager()
        self.users = {}  # user_id -> {role, ...}

    def create_token(self, user_id: str, role: str, expires_in: int = 3600) -> str:
        payload = {
            "sub": user_id, "role": role,
            "iat": int(time.time()), "exp": int(time.time()) + expires_in,
            "jti": str(uuid.uuid4()),
        }
        return jwt_sign(payload, self.jwt_secret)

    def authenticate(self, auth_header: str | None, api_key_header: str | None) -> dict | None:
        """Authenticate request. Returns user context or None."""
        # Try Bearer token first
        if auth_header and auth_header.startswith("Bearer "):
            token = auth_header[7:]
            payload = jwt_verify(token, self.jwt_secret)
            if payload:
                user_id = payload.get("sub")
                return {"user_id": user_id, "role": payload.get("role"), "type": "jwt"}

        # Try API key
        if api_key_header:
            ak = self.api_keys.verify(api_key_header)
            if ak:
                return {"client": ak.client_name, "scopes": ak.scopes, "type": "api_key"}

        return None

    def authorize(self, context: dict, resource: str, action: str, is_self: bool = False) -> bool:
        """Check authorization."""
        if not context: return False
        if context["type"] == "api_key":
            return self.api_keys.has_scope(context.get("client", ""), f"{resource}:{action}")
        # JWT → check role
        try:
            role = Role(context.get("role", "viewer"))
        except ValueError:
            role = Role.VIEWER
        return has_permission(role, resource, action, is_self)

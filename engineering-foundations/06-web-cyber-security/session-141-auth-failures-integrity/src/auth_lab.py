"""Authentication failures & data integrity lab."""
import hashlib, hmac, os, secrets, time, json, base64
from dataclasses import dataclass
from enum import Enum

class AuthFailure(Enum):
    WEAK_PASSWORD = "weak_password"
    NO_MFA = "no_mfa"
    SESSION_FIXATION = "session_fixation"
    PREDICTABLE_TOKEN = "predictable_token"
    NO_LOCKOUT = "no_lockout"
    CREDENTIAL_STUFFING = "credential_stuffing"
    PASSWORD_SPRAYING = "password_spraying"
    SESSION_HIJACKING = "session_hijacking"
    INSECURE_RESET = "insecure_reset"

@dataclass
class AuthConfig:
    min_password_length: int = 8
    require_mfa: bool = False
    max_login_attempts: int = 5
    lockout_duration: int = 900  # 15 min
    session_timeout: int = 3600
    password_history: int = 5
    require_complexity: bool = False

def check_password_strength(password: str, config: AuthConfig) -> list[str]:
    """Check password against policy."""
    issues = []
    if len(password) < config.min_password_length:
        issues.append(f"Too short (min {config.min_password_length})")
    if config.require_complexity:
        if not any(c.isupper() for c in password):
            issues.append("Missing uppercase")
        if not any(c.islower() for c in password):
            issues.append("Missing lowercase")
        if not any(c.isdigit() for c in password):
            issues.append("Missing digit")
        if not any(c in '!@#$%^&*()_+-=[]{}|;:,.<>?' for c in password):
            issues.append("Missing special char")
    # Common passwords check
    common = ["password", "123456", "admin", "letmein", "welcome", "qwerty"]
    if password.lower() in common:
        issues.append("Common password")
    return issues

class LoginTracker:
    """Track login attempts for brute-force protection."""

    def __init__(self, config: AuthConfig):
        self.config = config
        self.attempts = {}  # ip -> {count, locked_until}

    def is_locked(self, identifier: str) -> bool:
        """Check if identifier (IP/user) is locked out."""
        entry = self.attempts.get(identifier)
        if not entry:
            return False
        if entry["locked_until"] and time.time() < entry["locked_until"]:
            return True
        return False

    def record_attempt(self, identifier: str, success: bool):
        """Record login attempt."""
        if identifier not in self.attempts:
            self.attempts[identifier] = {"count": 0, "locked_until": 0}
        entry = self.attempts[identifier]
        if success:
            entry["count"] = 0
            entry["locked_until"] = 0
        else:
            entry["count"] += 1
            if entry["count"] >= self.config.max_login_attempts:
                entry["locked_until"] = time.time() + self.config.lockout_duration

    def remaining_attempts(self, identifier: str) -> int:
        entry = self.attempts.get(identifier, {"count": 0})
        return max(0, self.config.max_login_attempts - entry["count"])

class SessionManager:
    """Secure session management."""

    def __init__(self, config: AuthConfig):
        self.config = config
        self.sessions = {}  # session_id -> {user_id, created, expires}

    def create_session(self, user_id: int) -> str:
        """Create new session with secure token."""
        sid = secrets.token_urlsafe(32)  # 256-bit random
        now = time.time()
        self.sessions[sid] = {
            "user_id": user_id,
            "created": now,
            "expires": now + self.config.session_timeout,
            "rotated": False,
        }
        return sid

    def validate_session(self, session_id: str) -> dict | None:
        """Validate session, return user_id if valid."""
        sess = self.sessions.get(session_id)
        if not sess:
            return None
        if time.time() > sess["expires"]:
            del self.sessions[session_id]
            return None
        return sess

    def rotate_session(self, old_sid: str) -> str | None:
        """Rotate session ID (prevent fixation)."""
        sess = self.sessions.get(old_sid)
        if not sess:
            return None
        del self.sessions[old_sid]
        return self.create_session(sess["user_id"])

    def destroy_session(self, session_id: str):
        self.sessions.pop(session_id, None)

class IntegrityChecker:
    """Data integrity verification."""

    @staticmethod
    def hmac_sign(data: str, key: bytes) -> str:
        """Sign data with HMAC-SHA256."""
        return hmac.new(key, data.encode(), hashlib.sha256).hexdigest()

    @staticmethod
    def hmac_verify(data: str, signature: str, key: bytes) -> bool:
        """Verify HMAC signature (constant-time)."""
        expected = IntegrityChecker.hmac_sign(data, key)
        return hmac.compare_digest(expected, signature)

    @staticmethod
    def checksum(data: str) -> str:
        """Simple checksum for data integrity."""
        return hashlib.sha256(data.encode()).hexdigest()[:16]

# ---------- Auth failure detection ----------

def detect_auth_failures(config: dict) -> list[dict]:
    """Detect authentication security issues in config."""
    failures = []
    if not config.get("mfa_enabled", False):
        failures.append({"type": AuthFailure.NO_MFA.value, "severity": "HIGH"})
    if config.get("max_attempts", 999) > 10:
        failures.append({"type": AuthFailure.NO_LOCKOUT.value, "severity": "MEDIUM"})
    if config.get("session_timeout", 99999) > 86400:
        failures.append({"type": AuthFailure.SESSION_HIJACKING.value, "severity": "MEDIUM"})
    if not config.get("password_policy", {}).get("min_length", 0) >= 8:
        failures.append({"type": AuthFailure.WEAK_PASSWORD.value, "severity": "HIGH"})
    if config.get("session_regenerate", False) == False:
        failures.append({"type": AuthFailure.SESSION_FIXATION.value, "severity": "MEDIUM"})
    return failures

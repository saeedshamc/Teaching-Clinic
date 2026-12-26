"""CSRF protection toolkit."""
import secrets, hmac, hashlib, time, json
from urllib.parse import urlencode

class CSRFToken:
    """CSRF token generation and validation."""

    def __init__(self, secret_key: bytes):
        self.secret = secret_key

    def generate(self, session_id: str) -> str:
        """Generate CSRF token bound to session."""
        timestamp = str(int(time.time()))
        # HMAC of session_id + timestamp
        message = f"{session_id}:{timestamp}"
        sig = hmac.new(self.secret, message.encode(), hashlib.sha256).hexdigest()[:32]
        return f"{timestamp}.{sig}"

    def validate(self, token: str, session_id: str, max_age: int = 3600) -> bool:
        """Validate CSRF token."""
        try:
            timestamp, sig = token.split(".", 1)
            # Check expiry
            if time.time() - int(timestamp) > max_age:
                return False
            # Verify signature
            message = f"{session_id}:{timestamp}"
            expected = hmac.new(self.secret, message.encode(), hashlib.sha256).hexdigest()[:32]
            return hmac.compare_digest(sig, expected)
        except (ValueError, AttributeError):
            return False

class CSRFMiddleware:
    """CSRF protection middleware simulation."""

    SAFE_METHODS = {"GET", "HEAD", "OPTIONS", "TRACE"}

    def __init__(self, secret_key: bytes):
        self.token_gen = CSRFToken(secret_key)

    def is_safe_method(self, method: str) -> bool:
        return method.upper() in self.SAFE_METHODS

    def check_request(self, method: str, session_id: str,
                      csrf_token: str = None, origin: str = None,
                      referer: str = None, allowed_origins: list = None) -> tuple[bool, str]:
        """Check if request is CSRF-safe."""
        # Safe methods don't need CSRF protection
        if self.is_safe_method(method):
            return True, "safe_method"

        # Check token
        if csrf_token:
            if self.token_gen.validate(csrf_token, session_id):
                return True, "valid_token"
            return False, "invalid_token"

        # Check Origin/Referer as fallback
        if origin or referer:
            check_url = origin or referer
            if allowed_origins:
                from urllib.parse import urlparse
                parsed = urlparse(check_url)
                if parsed.netloc in allowed_origins:
                    return True, "valid_origin"
            return False, "origin_mismatch"

        return False, "no_csrf_protection"

class DoubleSubmitCookie:
    """Double Submit Cookie pattern."""

    def __init__(self):
        self.cookies = {}

    def set_cookie(self, session_id: str) -> str:
        """Set CSRF cookie."""
        token = secrets.token_urlsafe(32)
        self.cookies[session_id] = token
        return token

    def validate(self, session_id: str, cookie_token: str, header_token: str) -> bool:
        """Validate double-submit: cookie must match header."""
        expected = self.cookies.get(session_id)
        if not expected:
            return False
        # Both cookie and header must match
        return hmac.compare_digest(cookie_token, expected) and \
               hmac.compare_digest(header_token, expected)

def generate_csrf_form(token: str, action: str = "") -> str:
    """Generate HTML form with CSRF token."""
    return f'''
    <form method="POST" action="{action}">
        <input type="hidden" name="csrf_token" value="{token}">
        <!-- form fields -->
    </form>
    '''

def generate_csrf_meta_tag(token: str) -> str:
    """Generate meta tag for AJAX requests."""
    return f'<meta name="csrf-token" content="{token}">'

def analyze_csrf_protection(code: str) -> list[str]:
    """Check code for CSRF protection."""
    issues = []
    code_lower = code.lower()
    # Check for POST/PUT/DELETE without CSRF
    if any(method in code_lower for method in ["post", "put", "delete", "patch"]):
        if "csrf" not in code_lower and "xsrf" not in code_lower:
            issues.append("State-changing methods without CSRF protection")
    # Check for missing SameSite cookie
    if "cookie" in code_lower and "samesite" not in code_lower:
        issues.append("Cookies without SameSite attribute")
    return issues

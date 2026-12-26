"""HTTP security headers and Content Security Policy tools."""
import re, json, base64, hashlib
from dataclasses import dataclass, field

SECURITY_HEADERS = {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "X-XSS-Protection": "0",  # deprecated; CSP is the replacement
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}

@dataclass
class CSPConfig:
    """Content Security Policy configuration."""
    default_src: list[str] = field(default_factory=lambda: ["'self'"])
    script_src: list[str] = field(default_factory=lambda: ["'self'"])
    style_src: list[str] = field(default_factory=lambda: ["'self'", "'unsafe-inline'"])
    img_src: list[str] = field(default_factory=lambda: ["'self'", "data:", "https:"])
    font_src: list[str] = field(default_factory=lambda: ["'self'"])
    connect_src: list[str] = field(default_factory=lambda: ["'self'"])
    frame_ancestors: list[str] = field(default_factory=lambda: ["'none'"])
    base_uri: list[str] = field(default_factory=lambda: ["'self'"])
    form_action: list[str] = field(default_factory=lambda: ["'self'"])
    object_src: list[str] = field(default_factory=lambda: ["'none'"])
    upgrade_insecure_requests: bool = True
    report_uri: str = None
    report_to: str = None
    enforce: bool = True  # False = Report-Only mode

    def build(self) -> str:
        """Build CSP header value."""
        directives = []
        if self.default_src:
            directives.append(f"default-src {' '.join(self.default_src)}")
        if self.script_src:
            directives.append(f"script-src {' '.join(self.script_src)}")
        if self.style_src:
            directives.append(f"style-src {' '.join(self.style_src)}")
        if self.img_src:
            directives.append(f"img-src {' '.join(self.img_src)}")
        if self.font_src:
            directives.append(f"font-src {' '.join(self.font_src)}")
        if self.connect_src:
            directives.append(f"connect-src {' '.join(self.connect_src)}")
        if self.frame_ancestors:
            directives.append(f"frame-ancestors {' '.join(self.frame_ancestors)}")
        if self.base_uri:
            directives.append(f"base-uri {' '.join(self.base_uri)}")
        if self.form_action:
            directives.append(f"form-action {' '.join(self.form_action)}")
        if self.object_src:
            directives.append(f"object-src {' '.join(self.object_src)}")
        if self.upgrade_insecure_requests:
            directives.append("upgrade-insecure-requests")
        if self.report_uri:
            directives.append(f"report-uri {self.report_uri}")
        if self.report_to:
            directives.append(f"report-to {self.report_to}")
        return "; ".join(directives)

    def header_name(self) -> str:
        return "Content-Security-Policy" if self.enforce else "Content-Security-Policy-Report-Only"

class SecurityHeadersMiddleware:
    """Add security headers to HTTP responses."""

    def __init__(self, csp: CSPConfig = None, extra_headers: dict = None):
        self.csp = csp or CSPConfig()
        self.extra = extra_headers or {}

    def process_response(self, headers: dict) -> dict:
        """Add security headers to response."""
        result = dict(headers)
        # Add standard security headers
        for name, value in SECURITY_HEADERS.items():
            result[name] = value
        # Add CSP
        result[self.csp.header_name()] = self.csp.build()
        # Add extra headers
        result.update(self.extra)
        # Remove X-XSS-Protection if CSP is enforced (deprecated)
        if self.csp.enforce:
            result.pop("X-XSS-Protection", None)
        return result

class NonceProvider:
    """Generate and validate CSP nonces."""

    @staticmethod
    def generate() -> str:
        """Generate a cryptographic nonce."""
        import secrets
        return base64.b64encode(secrets.token_bytes(16)).decode()

    @staticmethod
    def hash_script(script_content: str) -> str:
        """Generate SHA-256 hash for script-src 'sha256-...' directive."""
        digest = hashlib.sha256(script_content.encode()).digest()
        return f"'sha256-{base64.b64encode(digest).decode()}'"

class CSPAnalyzer:
    """Analyze CSP for weaknesses."""

    WEAK_PATTERNS = [
        (r"'unsafe-inline'", "unsafe-inline allows inline scripts/styles"),
        (r"'unsafe-eval'", "unsafe-eval allows eval() — XSS risk"),
        (r"\*", "wildcard allows any source"),
        (r"https?://\*", "wildcard scheme allows any HTTPS source"),
        (r"data:", "data: URIs can bypass CSP"),
        (r"blob:", "blob: URIs can bypass CSP"),
    ]

    @staticmethod
    def analyze(csp_header: str) -> list[str]:
        """Find weaknesses in CSP header."""
        issues = []
        for pattern, description in CSPAnalyzer.WEAK_PATTERNS:
            if re.search(pattern, csp_header):
                issues.append(description)
        # Check for missing critical directives
        if "default-src" not in csp_header:
            issues.append("Missing default-src directive")
        if "object-src" not in csp_header:
            issues.append("Missing object-src — plugins can be loaded")
        if "base-uri" not in csp_header:
            issues.append("Missing base-uri — base tag hijacking possible")
        if "frame-ancestors" not in csp_header:
            issues.append("Missing frame-ancestors — clickjacking possible")
        return issues

class HSTSConfig:
    """HTTP Strict Transport Security configuration."""

    @staticmethod
    def build(max_age: int = 31536000, include_subdomains: bool = True,
              preload: bool = False) -> str:
        parts = [f"max-age={max_age}"]
        if include_subdomains:
            parts.append("includeSubDomains")
        if preload:
            parts.append("preload")
        return "; ".join(parts)

class PermissionsPolicy:
    """Permissions Policy (formerly Feature-Policy) builder."""

    FEATURES = ["camera", "microphone", "geolocation", "payment", "usb",
                "fullscreen", "accelerometer", "gyroscope", "magnetometer"]

    @staticmethod
    def build(disabled: list[str] = None, allowed: dict = None) -> str:
        parts = []
        disabled = disabled or []
        allowed = allowed or {}
        for feature in PermissionsPolicy.FEATURES:
            if feature in allowed:
                parts.append(f"{feature}=({allowed[feature]})")
            elif feature in disabled:
                parts.append(f"{feature}=()")
        return ", ".join(parts)

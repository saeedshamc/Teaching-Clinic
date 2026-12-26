"""CORS done right and TLS/HTTPS configuration tools."""
import re, ssl, socket, hashlib, hmac, time, base64, json
from dataclasses import dataclass, field
from urllib.parse import urlparse

# ==================== CORS ====================

@dataclass
class CORSConfig:
    """CORS configuration — explicit, no wildcards."""
    allowed_origins: list[str] = field(default_factory=list)
    allowed_methods: list[str] = field(default_factory=lambda: ["GET", "POST", "PUT", "DELETE", "OPTIONS"])
    allowed_headers: list[str] = field(default_factory=lambda: ["Content-Type", "Authorization", "X-Requested-With"])
    allow_credentials: bool = False
    max_age: int = 86400

    def validate_origin(self, origin: str) -> bool:
        """Check if origin is allowed."""
        if not origin:
            return False
        # Exact match only — no wildcard with credentials
        if self.allow_credentials and "*" in self.allowed_origins:
            raise ValueError("Cannot use wildcard with credentials")
        if "*" in self.allowed_origins:
            return True
        return origin in self.allowed_origins

    def build_headers(self, origin: str) -> dict:
        """Build CORS headers for response."""
        if not self.validate_origin(origin):
            return {}  # No CORS headers = browser blocks
        headers = {
            "Access-Control-Allow-Origin": origin,  # Reflect specific origin, not *
            "Access-Control-Allow-Methods": ", ".join(self.allowed_methods),
            "Access-Control-Allow-Headers": ", ".join(self.allowed_headers),
            "Access-Control-Max-Age": str(self.max_age),
        }
        if self.allow_credentials:
            headers["Access-Control-Allow-Credentials"] = "true"
        return headers

    def handle_preflight(self, origin: str, method: str, headers: str) -> dict:
        """Handle OPTIONS preflight request."""
        if not self.validate_origin(origin):
            return {"status": 403, "headers": {}}
        response_headers = self.build_headers(origin)
        # Check if requested method is allowed
        if method.upper() not in [m.upper() for m in self.allowed_methods]:
            return {"status": 405, "headers": {}}
        return {"status": 200, "headers": response_headers}

class CORSAttackSimulator:
    """Demonstrate CORS misconfigurations (defensive testing)."""

    @staticmethod
    def detect_misconfig(config: CORSConfig) -> list[str]:
        """Detect common CORS misconfigurations."""
        issues = []
        if "*" in config.allowed_origins and config.allow_credentials:
            issues.append("CRITICAL: Wildcard origin with credentials")
        if not config.allowed_origins:
            issues.append("No allowed origins configured")
        if len(config.allowed_origins) > 10:
            issues.append("Too many origins — review necessity")
        if "null" in config.allowed_origins:
            issues.append("null origin allowed — sandboxed iframe risk")
        # Check for overly permissive methods
        if "*" in config.allowed_methods:
            issues.append("Wildcard methods allowed")
        return issues

# ==================== TLS/HTTPS ====================

@dataclass
class TLSConfig:
    """TLS configuration best practices."""
    min_version: str = "TLSv1.2"
    max_version: str = "TLSv1.3"
    cipher_suites: list[str] = field(default_factory=lambda: [
        "TLS_AES_256_GCM_SHA384",
        "TLS_CHACHA20_POLY1305_SHA256",
        "TLS_AES_128_GCM_SHA256",
    ])
    hsts_max_age: int = 31536000
    hsts_include_subdomains: bool = True
    hsts_preload: bool = True
    cert_path: str = None
    key_path: str = None

    def validate(self) -> list[str]:
        """Validate TLS configuration."""
        issues = []
        if self.min_version in ["SSLv3", "TLSv1.0", "TLSv1.1"]:
            issues.append(f"Insecure minimum TLS version: {self.min_version}")
        if "TLS_RSA" in str(self.cipher_suites):
            issues.append("RSA key exchange — no forward secrecy")
        if "RC4" in str(self.cipher_suites) or "DES" in str(self.cipher_suites):
            issues.append("Weak cipher suite detected")
        if self.hsts_max_age < 31536000:
            issues.append("HSTS max-age too short (< 1 year)")
        if not self.hsts_include_subdomains:
            issues.append("HSTS missing includeSubDomains")
        return issues

class HTTPSChecker:
    """Check HTTPS/TLS configuration of a URL."""

    @staticmethod
    def check_url(url: str, timeout: int = 5) -> dict:
        """Check if URL uses HTTPS and get TLS info."""
        parsed = urlparse(url)
        result = {
            "url": url,
            "scheme": parsed.scheme,
            "is_https": parsed.scheme == "https",
            "tls_version": None,
            "cipher": None,
            "cert_expiry": None,
            "issues": [],
        }
        if parsed.scheme != "https":
            result["issues"].append("Not using HTTPS")
            return result
        try:
            ctx = ssl.create_default_context()
            with socket.create_connection((parsed.hostname, parsed.port or 443), timeout=timeout) as sock:
                with ctx.wrap_socket(sock, server_hostname=parsed.hostname) as ssock:
                    result["tls_version"] = ssock.version()
                    result["cipher"] = ssock.cipher()[0]
                    cert = ssock.getpeercert()
                    result["cert_expiry"] = cert.get("notAfter")
            # Check TLS version
            if result["tls_version"] in ["TLSv1", "TLSv1.1"]:
                result["issues"].append(f"Weak TLS version: {result['tls_version']}")
            if "RC4" in result["cipher"] or "DES" in result["cipher"]:
                result["issues"].append(f"Weak cipher: {result['cipher']}")
        except Exception as e:
            result["issues"].append(f"Connection error: {e}")
        return result

class HSTSPreloadChecker:
    """Check HSTS preload eligibility."""

    @staticmethod
    def check_preload_eligibility(domain: str, hsts_header: str) -> dict:
        """Check if domain qualifies for HSTS preload list."""
        requirements = {
            "https_redirect": True,  # Must redirect HTTP→HTTPS
            "hsts_header": bool(hsts_header and "max-age=" in hsts_header),
            "max_age": False,
            "include_subdomains": False,
            "preload": False,
            "valid_cert": True,
        }
        # Parse HSTS header
        if "max-age=" in hsts_header:
            match = re.search(r"max-age=(\d+)", hsts_header)
            if match and int(match.group(1)) >= 31536000:
                requirements["max_age"] = True
        if "includeSubDomains" in hsts_header:
            requirements["include_subdomains"] = True
        if "preload" in hsts_header:
            requirements["preload"] = True
        eligible = all(requirements.values())
        return {"domain": domain, "eligible": eligible, "requirements": requirements}

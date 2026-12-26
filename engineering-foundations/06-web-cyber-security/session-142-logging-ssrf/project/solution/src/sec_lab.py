"""Logging failures & SSRF protection lab."""
import re, json, time, hashlib
from urllib.parse import urlparse
from dataclasses import dataclass, field
from enum import Enum

class LogEvent(Enum):
    AUTH_SUCCESS = "auth_success"
    AUTH_FAILURE = "auth_failure"
    ACCESS_DENIED = "access_denied"
    DATA_ACCESS = "data_access"
    DATA_MODIFY = "data_modify"
    ADMIN_ACTION = "admin_action"
    ERROR = "error"
    SECURITY_ALERT = "security_alert"

@dataclass
class LogEntry:
    timestamp: float
    event: str
    user_id: str = ""
    ip: str = ""
    resource: str = ""
    details: dict = field(default_factory=dict)
    severity: str = "INFO"  # DEBUG, INFO, WARN, ERROR, CRITICAL

class SecurityLogger:
    """Structured security logging."""

    def __init__(self):
        self.entries = []
        self.alerts = []

    def log(self, event: LogEvent, user_id: str = "", ip: str = "",
            resource: str = "", details: dict = None, severity: str = "INFO"):
        entry = LogEntry(
            timestamp=time.time(),
            event=event.value,
            user_id=user_id,
            ip=ip,
            resource=resource,
            details=details or {},
            severity=severity,
        )
        self.entries.append(entry)
        # Check for security alerts
        if severity in ("WARN", "ERROR", "CRITICAL"):
            self.alerts.append(entry)
        return entry

    def get_events(self, event_type: str = None, user_id: str = None,
                   since: float = 0) -> list[LogEntry]:
        """Query log entries."""
        results = []
        for e in self.entries:
            if since and e.timestamp < since:
                continue
            if event_type and e.event != event_type:
                continue
            if user_id and e.user_id != user_id:
                continue
            results.append(e)
        return results

    def auth_summary(self, user_id: str = None) -> dict:
        """Summarize auth events."""
        events = self.get_events(user_id=user_id)
        auth_events = [e for e in events if "auth" in e.event]
        return {
            "total": len(auth_events),
            "success": len([e for e in auth_events if e.event == "auth_success"]),
            "failure": len([e for e in auth_events if e.event == "auth_failure"]),
            "failure_rate": len([e for e in auth_events if e.event == "auth_failure"]) / max(len(auth_events), 1) * 100,
        }

# ---------- SSRF protection ----------

class SSRFProtector:
    """Protect against Server-Side Request Forgery."""

    # Blocked IP ranges (private, loopback, link-local, metadata)
    BLOCKED_IPS = [
        "127.", "10.", "172.16.", "172.17.", "172.18.", "172.19.",
        "172.20.", "172.21.", "172.22.", "172.23.", "172.24.", "172.25.",
        "172.26.", "172.27.", "172.28.", "172.29.", "172.30.", "172.31.",
        "192.168.", "169.254.", "0.0.0.0", "::1", "localhost",
        "metadata.google.internal", "169.254.169.254",
    ]

    # Blocked hostnames
    BLOCKED_HOSTS = ["localhost", "127.0.0.1", "0.0.0.0", "::1",
                     "metadata.google.internal", "169.254.169.254"]

    # Allowed schemes
    ALLOWED_SCHEMES = ["http", "https"]

    def __init__(self, allowed_domains: list[str] = None):
        self.allowed_domains = allowed_domains or []

    def validate_url(self, url: str) -> tuple[bool, str]:
        """Validate URL for SSRF. Returns (safe, reason)."""
        try:
            parsed = urlparse(url)
        except Exception:
            return False, "Invalid URL format"

        # Check scheme
        if parsed.scheme not in self.ALLOWED_SCHEMES:
            return False, f"Scheme not allowed: {parsed.scheme}"

        # Check hostname
        hostname = parsed.hostname or ""
        if hostname in self.BLOCKED_HOSTS:
            return False, f"Blocked hostname: {hostname}"

        # Check IP ranges
        for blocked in self.BLOCKED_IPS:
            if hostname.startswith(blocked):
                return False, f"Blocked IP range: {hostname}"

        # Check allowed domains (if whitelist configured)
        if self.allowed_domains:
            if not any(hostname.endswith(d) for d in self.allowed_domains):
                return False, f"Domain not in whitelist: {hostname}"

        # Check for suspicious patterns
        if "@" in url:  # userinfo trick
            return False, "URL contains userinfo"
        if ".." in parsed.path:  # path traversal
            return False, "Path traversal detected"

        return True, "OK"

    def safe_request(self, url: str) -> dict:
        """Validate then simulate safe request."""
        safe, reason = self.validate_url(url)
        if not safe:
            return {"error": reason, "blocked": True}
        return {"url": url, "blocked": False, "status": "simulated"}

def detect_ssrf_patterns(code: str) -> list[dict]:
    """Detect SSRF-prone code patterns."""
    findings = []
    patterns = [
        (r'requests\.(get|post|put|delete)\(.*request\.', "HTTP request with user input"),
        (r'urllib\.request\.urlopen\(.*request\.', "urlopen with user input"),
        (r'fetch\(.*params\.', "fetch with user input"),
        (r'http://\$\{', "template URL with variable"),
        (r'internal.*ip', "internal IP reference"),
        (r'metadata.*google', "cloud metadata reference"),
    ]
    for i, line in enumerate(code.splitlines(), 1):
        for pattern, desc in patterns:
            if re.search(pattern, line, re.IGNORECASE):
                findings.append({"line": i, "type": "SSRF", "desc": desc, "code": line.strip()})
    return findings

def detect_logging_gaps(code: str) -> list[str]:
    """Detect missing security logging."""
    gaps = []
    code_lower = code.lower()
    has_logging = any(p in code_lower for p in ["logger.log(", "logging.", ".log(", "audit(", "log_event("])
    if not has_logging:
        if "login" in code_lower or "auth" in code_lower or "signin" in code_lower:
            gaps.append("Auth endpoints without logging")
        if "password" in code_lower:
            gaps.append("Password operations without logging")
        if "admin" in code_lower:
            gaps.append("Admin actions without logging")
        if "delete" in code_lower:
            gaps.append("Delete operations without logging")
    return gaps

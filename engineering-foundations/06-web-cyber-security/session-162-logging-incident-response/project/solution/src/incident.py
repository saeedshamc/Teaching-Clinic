"""Security logging, monitoring, and incident response."""
import json, time, re, hashlib
from dataclasses import dataclass, field
from enum import Enum
from collections import defaultdict
import fakeredis

class LogLevel(Enum):
    DEBUG = "debug"
    INFO = "info"
    WARN = "warn"
    ERROR = "error"
    CRITICAL = "critical"
    SECURITY = "security"  # Security-specific events

@dataclass
class LogEntry:
    timestamp: float
    level: LogLevel
    event: str
    user_id: str = None
    ip_address: str = None
    user_agent: str = None
    details: dict = field(default_factory=dict)
    trace_id: str = None

    def to_dict(self) -> dict:
        return {
            "timestamp": self.timestamp,
            "level": self.level.value,
            "event": self.event,
            "user_id": self.user_id,
            "ip_address": self.ip_address,
            "user_agent": self.user_agent,
            "details": self.details,
            "trace_id": self.trace_id,
        }

class SecurityLogger:
    """Structured security logging — never log secrets."""

    SENSITIVE_FIELDS = ["password", "token", "secret", "key", "auth", "credential"]

    def __init__(self, redis_client=None):
        self.redis = redis_client or fakeredis.FakeRedis(decode_responses=True)
        self._buffer = []

    def _redact(self, data: dict) -> dict:
        """Redact sensitive fields from log data."""
        result = {}
        for k, v in data.items():
            if any(s in k.lower() for s in self.SENSITIVE_FIELDS):
                result[k] = "[REDACTED]"
            elif isinstance(v, dict):
                result[k] = self._redact(v)
            else:
                result[k] = v
        return result

    def log(self, level: LogLevel, event: str, **kwargs) -> LogEntry:
        """Log a security event."""
        entry = LogEntry(
            timestamp=time.time(),
            level=level,
            event=event,
            user_id=kwargs.pop("user_id", None),
            ip_address=kwargs.pop("ip_address", None),
            user_agent=kwargs.pop("user_agent", None),
            details=self._redact(kwargs),
            trace_id=kwargs.pop("trace_id", None),
        )
        self._buffer.append(entry)
        # Store in Redis for persistence
        self.redis.lpush("security_logs", json.dumps(entry.to_dict()))
        # Keep last 10000
        self.redis.ltrim("security_logs", 0, 9999)
        return entry

    def log_auth_event(self, event: str, user_id: str, ip: str, success: bool, **kwargs):
        """Log authentication events."""
        level = LogLevel.INFO if success else LogLevel.WARN
        return self.log(level, f"auth.{event}", user_id=user_id, ip_address=ip,
                       success=success, **kwargs)

    def log_access_denied(self, user_id: str, resource: str, action: str, ip: str):
        """Log access control violations."""
        return self.log(LogLevel.SECURITY, "access.denied",
                       user_id=user_id, ip_address=ip,
                       resource=resource, action=action)

    def log_suspicious_activity(self, event: str, user_id: str, ip: str, details: dict):
        """Log suspicious activity."""
        return self.log(LogLevel.SECURITY, f"suspicious.{event}",
                       user_id=user_id, ip_address=ip, details=details)

    def query_logs(self, event: str = None, user_id: str = None,
                   level: LogLevel = None, since: float = None,
                   limit: int = 100) -> list[dict]:
        """Query logs with filters."""
        results = []
        count = self.redis.llen("security_logs")
        for i in range(min(count, 1000)):  # Check last 1000
            raw = self.redis.lindex("security_logs", i)
            if not raw:
                break
            entry = json.loads(raw)
            if event and entry["event"] != event:
                continue
            if user_id and entry["user_id"] != user_id:
                continue
            if level and entry["level"] != level.value:
                continue
            if since and entry["timestamp"] < since:
                continue
            results.append(entry)
            if len(results) >= limit:
                break
        return results

class ThreatDetector:
    """Detect threats from log patterns."""

    def __init__(self, logger: SecurityLogger):
        self.logger = logger

    def detect_brute_force(self, ip: str, window_minutes: int = 5,
                           threshold: int = 10) -> bool:
        """Detect brute force attack from failed logins."""
        since = time.time() - (window_minutes * 60)
        logs = self.logger.query_logs(event="auth.login_failed", since=since, limit=1000)
        failed_ips = defaultdict(int)
        for log in logs:
            if log["ip_address"] == ip:
                failed_ips[ip] += 1
        return failed_ips.get(ip, 0) >= threshold

    def detect_scanning(self, ip: str, window_minutes: int = 10,
                        threshold: int = 50) -> bool:
        """Detect port/path scanning."""
        since = time.time() - (window_minutes * 60)
        logs = self.logger.query_logs(since=since, limit=1000)
        scan_count = sum(
            1 for log in logs
            if log["ip_address"] == ip and
            ("404" in str(log.get("details", {})) or "not_found" in log.get("event", ""))
        )
        return scan_count >= threshold

    def detect_data_exfiltration(self, user_id: str, window_hours: int = 1,
                                 threshold: int = 100) -> bool:
        """Detect unusual data access patterns."""
        since = time.time() - (window_hours * 3600)
        logs = self.logger.query_logs(user_id=user_id, since=since, limit=1000)
        export_count = sum(
            1 for log in logs
            if "export" in log.get("event", "") or "download" in log.get("event", "")
        )
        return export_count >= threshold

class IncidentResponse:
    """Incident response workflow."""

    SEVERITY_LEVELS = {
        "low": {"response_time": "24h", "escalation": False},
        "medium": {"response_time": "4h", "escalation": True},
        "high": {"response_time": "1h", "escalation": True},
        "critical": {"response_time": "15m", "escalation": True},
    }

    @staticmethod
    def create_incident(title: str, severity: str, description: str,
                        affected_systems: list[str] = None) -> dict:
        """Create incident record."""
        severity_lower = severity.lower()
        config = IncidentResponse.SEVERITY_LEVELS.get(severity_lower, IncidentResponse.SEVERITY_LEVELS["medium"])
        return {
            "id": f"INC-{int(time.time())}",
            "title": title,
            "severity": severity_lower,
            "description": description,
            "affected_systems": affected_systems or [],
            "status": "open",
            "created_at": time.time(),
            "response_deadline": time.time() + IncidentResponse._parse_time(config["response_time"]),
            "escalation_required": config["escalation"],
            "timeline": [{"time": time.time(), "action": "created"}],
        }

    @staticmethod
    def _parse_time(time_str: str) -> int:
        """Parse time string to seconds."""
        match = re.match(r"(\d+)([hm])", time_str)
        if match:
            value, unit = int(match.group(1)), match.group(2)
            return value * 3600 if unit == "h" else value * 60
        return 3600  # default 1 hour

    @staticmethod
    def update_incident(incident: dict, action: str, notes: str = ""):
        """Update incident with new action."""
        incident["timeline"].append({
            "time": time.time(),
            "action": action,
            "notes": notes,
        })
        if action in ["resolved", "closed"]:
            incident["status"] = action
            incident["resolved_at"] = time.time()

    @staticmethod
    def classify_incident(logs: list[dict]) -> dict:
        """Auto-classify incident from logs."""
        severity_scores = defaultdict(int)
        categories = defaultdict(int)

        for log in logs:
            event = log.get("event", "")
            level = log.get("level", "")

            if level == "critical" or "critical" in event:
                severity_scores["critical"] += 10
            elif level == "security" or "suspicious" in event:
                severity_scores["high"] += 5
            elif level == "warn" or "denied" in event:
                severity_scores["medium"] += 2
            elif level == "error":
                severity_scores["low"] += 1

            if "auth" in event:
                categories["authentication"] += 1
            elif "access" in event:
                categories["access_control"] += 1
            elif "injection" in event or "xss" in event:
                categories["injection"] += 1
            elif "scan" in event or "probe" in event:
                categories["scanning"] += 1
            elif "data" in event or "export" in event:
                categories["data_exfiltration"] += 1

        max_score = max(severity_scores.values()) if severity_scores else 0
        if max_score >= 20:
            overall = "critical"
        elif max_score >= 10:
            overall = "high"
        elif max_score >= 4:
            overall = "medium"
        else:
            overall = "low"

        top_category = max(categories.items(), key=lambda x: x[1])[0] if categories else "unknown"

        return {
            "severity": overall,
            "category": top_category,
            "scores": dict(severity_scores),
            "categories": dict(categories),
            "log_count": len(logs),
        }

class AuditTrail:
    """Immutable audit trail for security events."""

    def __init__(self):
        self._entries = []
        self._hash_chain = []

    def add_entry(self, action: str, actor: str, resource: str,
                  details: dict = None, timestamp: float = None) -> dict:
        """Add entry to audit trail with hash chaining."""
        ts = timestamp or time.time()
        entry = {
            "timestamp": ts,
            "action": action,
            "actor": actor,
            "resource": resource,
            "details": details or {},
        }
        if self._hash_chain:
            prev_hash = self._hash_chain[-1]
        else:
            prev_hash = "0" * 64
        entry_data = json.dumps(entry, sort_keys=True)
        entry_hash = hashlib.sha256((prev_hash + entry_data).encode()).hexdigest()
        entry["hash"] = entry_hash
        entry["prev_hash"] = prev_hash

        self._entries.append(entry)
        self._hash_chain.append(entry_hash)
        return entry

    def verify_integrity(self) -> bool:
        """Verify audit trail hasn't been tampered."""
        for i, entry in enumerate(self._entries):
            expected_prev = self._hash_chain[i - 1] if i > 0 else "0" * 64
            entry_copy = {k: v for k, v in entry.items() if k not in ["hash", "prev_hash"]}
            entry_data = json.dumps(entry_copy, sort_keys=True)
            expected_hash = hashlib.sha256((expected_prev + entry_data).encode()).hexdigest()
            if entry["hash"] != expected_hash:
                return False
            if entry["prev_hash"] != expected_prev:
                return False
        return True

    def get_entries(self, actor: str = None, action: str = None) -> list[dict]:
        """Query audit entries."""
        results = self._entries
        if actor:
            results = [e for e in results if e["actor"] == actor]
        if action:
            results = [e for e in results if e["action"] == action]
        return results

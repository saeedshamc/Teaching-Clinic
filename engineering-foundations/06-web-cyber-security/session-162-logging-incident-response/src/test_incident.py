import sys, os, time, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from incident import *

@pytest.fixture
def logger():
    return SecurityLogger()

def test_log_basic(logger):
    entry = logger.log(LogLevel.INFO, "test.event", user_id="u1")
    assert entry.event == "test.event"
    assert entry.user_id == "u1"
    assert entry.level == LogLevel.INFO

def test_log_redacts_secrets(logger):
    entry = logger.log(LogLevel.INFO, "test", password="secret123", api_key="sk-abc")
    assert entry.details["password"] == "[REDACTED]"
    assert entry.details["api_key"] == "[REDACTED]"

def test_log_auth_event(logger):
    logger.log_auth_event("login_failed", "user1", "1.2.3.4", success=False)
    logs = logger.query_logs(event="auth.login_failed")
    assert len(logs) > 0
    assert logs[0]["user_id"] == "user1"

def test_log_access_denied(logger):
    logger.log_access_denied("user1", "/admin", "DELETE", "5.6.7.8")
    logs = logger.query_logs(event="access.denied")
    assert len(logs) > 0

def test_query_logs_with_filters(logger):
    logger.log(LogLevel.INFO, "event.a", user_id="u1")
    logger.log(LogLevel.WARN, "event.b", user_id="u2")
    logger.log(LogLevel.INFO, "event.c", user_id="u1")
    results = logger.query_logs(user_id="u1")
    assert len(results) == 2
    results2 = logger.query_logs(level=LogLevel.WARN)
    assert len(results2) == 1

def test_threat_detector_brute_force(logger):
    detector = ThreatDetector(logger)
    for _ in range(10):
        logger.log_auth_event("login_failed", "user1", "10.0.0.1", success=False)
    assert detector.detect_brute_force("10.0.0.1", window_minutes=5, threshold=10)
    assert not detector.detect_brute_force("10.0.0.2", window_minutes=5, threshold=10)

def test_incident_creation():
    incident = IncidentResponse.create_incident(
        "Data breach", "critical", "Unauthorized access detected",
        affected_systems=["db", "api"]
    )
    assert incident["severity"] == "critical"
    assert incident["status"] == "open"
    assert incident["escalation_required"] is True
    assert len(incident["timeline"]) == 1

def test_incident_update():
    incident = IncidentResponse.create_incident("Test", "low", "Test incident")
    IncidentResponse.update_incident(incident, "investigating", "Started investigation")
    IncidentResponse.update_incident(incident, "resolved", "Fixed")
    assert incident["status"] == "resolved"
    assert len(incident["timeline"]) == 3
    assert "resolved_at" in incident

def test_incident_classification():
    logs = [
        {"level": "critical", "event": "auth.breach", "ip_address": "1.2.3.4"},
        {"level": "security", "event": "suspicious.scan", "ip_address": "1.2.3.4"},
        {"level": "warn", "event": "access.denied", "ip_address": "5.6.7.8"},
    ]
    result = IncidentResponse.classify_incident(logs)
    assert result["severity"] in ["critical", "high", "medium"]
    assert result["log_count"] == 3
    assert result["category"] in ["authentication", "access_control", "scanning"]

def test_audit_trail():
    trail = AuditTrail()
    trail.add_entry("login", "user1", "/dashboard")
    trail.add_entry("export", "user1", "/reports", {"format": "csv"})
    trail.add_entry("delete", "admin", "/users/123")
    assert trail.verify_integrity()
    entries = trail.get_entries(actor="user1")
    assert len(entries) == 2
    entries2 = trail.get_entries(action="delete")
    assert len(entries2) == 1

def test_audit_trail_tamper():
    trail = AuditTrail()
    trail.add_entry("login", "user1", "/dashboard")
    trail.add_entry("export", "user1", "/reports")
    trail._entries[0]["actor"] = "hacker"
    assert not trail.verify_integrity()

import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from api_keys import *

@pytest.fixture
def mgr():
    return APIKeyManager()

def test_generate_key(mgr):
    key_id, raw_key = mgr.generate_key("test-app", scopes=["read", "write"])
    assert key_id.startswith("key_")
    assert raw_key.startswith("sk_")
    assert len(raw_key) > 30

def test_validate_key(mgr):
    key_id, raw_key = mgr.generate_key("test", scopes=["read"])
    api_key = mgr.validate_key(raw_key)
    assert api_key is not None
    assert api_key.name == "test"
    assert api_key.key_id == key_id

def test_invalid_key(mgr):
    assert mgr.validate_key("sk_invalid") is None

def test_check_scope(mgr):
    key_id, raw_key = mgr.generate_key("test", scopes=["read"])
    api_key = mgr.validate_key(raw_key)
    assert mgr.check_scope(api_key, "read")
    assert not mgr.check_scope(api_key, "write")
    assert not mgr.check_scope(api_key, "admin")

def test_admin_scope(mgr):
    key_id, raw_key = mgr.generate_key("admin-app", scopes=["admin"])
    api_key = mgr.validate_key(raw_key)
    assert mgr.check_scope(api_key, "read")
    assert mgr.check_scope(api_key, "write")
    assert mgr.check_scope(api_key, "admin")

def test_rate_limiting(mgr):
    key_id, raw_key = mgr.generate_key("limited", scopes=["read"], rate_limit=5)
    api_key = mgr.validate_key(raw_key)
    for _ in range(5):
        assert mgr.check_rate_limit(api_key)
    assert not mgr.check_rate_limit(api_key)

def test_revoke_key(mgr):
    key_id, raw_key = mgr.generate_key("test")
    mgr.revoke_key(key_id)
    assert mgr.validate_key(raw_key) is None

def test_rotate_key(mgr):
    key_id, raw_key = mgr.generate_key("test", scopes=["read"])
    new_id, new_raw = mgr.rotate_key(key_id)
    assert new_id != key_id
    assert new_raw != raw_key
    assert mgr.validate_key(raw_key) is None
    assert mgr.validate_key(new_raw) is not None

def test_scope_enforcer():
    allowed, reason = ScopeEnforcer.check_access(["read"], "GET", "/api/public")
    assert allowed
    allowed, reason = ScopeEnforcer.check_access(["read"], "GET", "/api/patients")
    assert allowed
    allowed, reason = ScopeEnforcer.check_access(["read"], "POST", "/api/patients")
    assert not allowed
    allowed, reason = ScopeEnforcer.check_access(["admin"], "DELETE", "/api/admin/users")
    assert allowed

def test_abuse_detector():
    detector = AbuseDetector()
    detector.track_request("key1", "/api/patients", "1.2.3.4")
    detector.track_request("key1", "/api/users", "1.2.3.4")
    anomalies = detector.detect_anomalies("key1")
    assert isinstance(anomalies, list)

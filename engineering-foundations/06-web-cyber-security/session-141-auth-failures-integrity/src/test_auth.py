import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from auth_lab import *

def test_password_strength():
    config = AuthConfig(min_password_length=8, require_complexity=True)
    assert len(check_password_strength("123", config)) > 0
    assert len(check_password_strength("password", config)) > 0
    assert len(check_password_strength("PASSWORD", config)) > 0
    assert check_password_strength("MyStr0ng!Pass", config) == []

def test_login_lockout():
    config = AuthConfig(max_login_attempts=3, lockout_duration=60)
    tracker = LoginTracker(config)
    for _ in range(3):
        tracker.record_attempt("192.168.1.1", success=False)
    assert tracker.is_locked("192.168.1.1")
    assert tracker.remaining_attempts("192.168.1.1") == 0
    tracker.record_attempt("192.168.1.1", success=True)
    assert not tracker.is_locked("192.168.1.1")
    assert tracker.remaining_attempts("192.168.1.1") == 3

def test_session_management():
    config = AuthConfig(session_timeout=3600)
    sm = SessionManager(config)
    sid = sm.create_session(42)
    sess = sm.validate_session(sid)
    assert sess["user_id"] == 42
    sm.sessions[sid]["expires"] = time.time() - 1
    assert sm.validate_session(sid) is None

def test_session_rotation():
    config = AuthConfig()
    sm = SessionManager(config)
    sid1 = sm.create_session(1)
    sid2 = sm.rotate_session(sid1)
    assert sid2 != sid1
    assert sm.validate_session(sid1) is None
    assert sm.validate_session(sid2) is not None

def test_hmac_integrity():
    key = b"secret-key"
    data = "patient-record-123"
    sig = IntegrityChecker.hmac_sign(data, key)
    assert IntegrityChecker.hmac_verify(data, sig, key)
    assert not IntegrityChecker.hmac_verify(data + "tampered", sig, key)
    assert not IntegrityChecker.hmac_verify(data, sig, b"wrong-key")

def test_auth_failure_detection():
    bad_config = {
        "mfa_enabled": False,
        "max_attempts": 999,
        "session_timeout": 999999,
        "password_policy": {"min_length": 4},
        "session_regenerate": False,
    }
    failures = detect_auth_failures(bad_config)
    types = [f["type"] for f in failures]
    assert AuthFailure.NO_MFA.value in types
    assert AuthFailure.NO_LOCKOUT.value in types
    assert AuthFailure.WEAK_PASSWORD.value in types

def test_good_config():
    good_config = {
        "mfa_enabled": True,
        "max_attempts": 5,
        "session_timeout": 3600,
        "password_policy": {"min_length": 12},
        "session_regenerate": True,
    }
    failures = detect_auth_failures(good_config)
    assert len(failures) == 0

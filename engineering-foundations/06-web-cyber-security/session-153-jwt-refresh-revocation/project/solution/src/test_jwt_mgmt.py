import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from jwt_mgmt import *

SECRET = b"test-secret-key-32bytes-long-1234"

@pytest.fixture
def mgr():
    return JWTManager(SECRET)

def test_create_access_token(mgr):
    token = mgr.create_access_token("user1", "admin")
    payload = mgr.verify_token(token)
    assert payload["sub"] == "user1"
    assert payload["role"] == "admin"
    assert payload["type"] == "access"

def test_create_refresh_token(mgr):
    token = mgr.create_refresh_token("user1")
    payload = mgr.verify_token(token)
    assert payload["sub"] == "user1"
    assert payload["type"] == "refresh"

def test_token_revocation(mgr):
    token = mgr.create_access_token("user1")
    payload = mgr.verify_token(token)
    jti = payload["jti"]
    # Revoke
    mgr.revoke_token(jti, ttl=3600)
    # Now invalid
    assert mgr.verify_token(token) is None

def test_refresh_token_rotation(mgr):
    refresh = mgr.create_refresh_token("user1")
    # First refresh works
    result = mgr.refresh_access_token(refresh)
    assert "access_token" in result
    assert "refresh_token" in result
    # Old refresh token is now revoked
    result2 = mgr.refresh_access_token(refresh)
    assert "error" in result2

def test_revoke_all_user_tokens(mgr):
    # Create multiple refresh tokens
    r1 = mgr.create_refresh_token("user1")
    r2 = mgr.create_refresh_token("user1")
    r3 = mgr.create_refresh_token("user2")
    # Revoke all for user1
    count = mgr.revoke_all_user_tokens("user1")
    assert count == 2
    # user1 tokens invalid
    assert mgr.verify_token(r1) is None or "error" in str(mgr.verify_token(r1))
    # user2 token still valid
    assert mgr.verify_token(r3) is not None

def test_token_expiry(mgr):
    # Access token with very short TTL
    token = mgr.create_access_token("user1", ttl=1)
    time.sleep(1.1)
    assert mgr.verify_token(token) is None

def test_blacklist():
    bl = TokenBlacklist()
    bl.add("token123", ttl=3600)
    assert bl.is_blacklisted("token123")
    assert not bl.is_blacklisted("token456")
    bl.remove("token123")
    assert not bl.is_blacklisted("token123")

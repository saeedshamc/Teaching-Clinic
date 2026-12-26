import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from ttl import *

@pytest.fixture
def r():
    return get_redis()

def test_ttl_commands(r):
    result = ttl_demo(r)
    assert result["ttl_persistent"] == -1  # no expiry
    assert 0 < result["ttl_temp"] <= 60
    assert 0 < result["ttl_withttl"] <= 30
    assert result["persist_temp"] is True
    assert result["ttl_after_persist"] == -1

def test_expiration_policies():
    policies = expiration_policies()
    assert "allkeys_lru" in policies
    assert "noeviction" in policies
    assert "volatile_lfu" in policies

def test_session_store(r):
    store = SessionStore(r)
    store.create_session("sess1", "user1")
    session = store.get_session("sess1")
    assert session["user_id"] == "user1"
    # TTL exists
    assert r.ttl("session:sess1") > 0
    # Destroy
    store.destroy_session("sess1")
    assert store.get_session("sess1") is None

def test_rate_limit_window(r):
    rl = RateLimitWindow(r, limit=3, window_seconds=60)
    assert rl.is_allowed("user1")  # 1
    assert rl.is_allowed("user1")  # 2
    assert rl.is_allowed("user1")  # 3
    assert not rl.is_allowed("user1")  # 4 → blocked
    assert rl.is_allowed("user2")  # different key

def test_idempotency_store(r):
    store = IdempotencyStore(r, ttl=3600)
    # First request → True (new)
    assert store.check_and_set("req1", "result1")
    # Duplicate → False
    assert not store.check_and_set("req1", "result1")
    # Different key → True
    assert store.check_and_set("req2", "result2")
    # TTL exists
    assert r.ttl("idem:req1") > 0

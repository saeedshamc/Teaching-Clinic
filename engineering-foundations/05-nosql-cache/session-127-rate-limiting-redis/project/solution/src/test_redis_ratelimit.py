import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from redis_ratelimit import *

@pytest.fixture
def r():
    return get_redis()

def test_fixed_window(r):
    rl = FixedWindowLimiter(r, limit=3, window_seconds=60)
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert not rl.is_allowed("u1")
    assert rl.is_allowed("u2")  # different key

def test_sliding_window(r):
    rl = SlidingWindowLimiter(r, limit=3, window_seconds=60)
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert not rl.is_allowed("u1")

def test_sliding_window_expiry(r):
    rl = SlidingWindowLimiter(r, limit=2, window_seconds=1)
    assert rl.is_allowed("exp")
    assert rl.is_allowed("exp")
    assert not rl.is_allowed("exp")
    time.sleep(1.2)
    assert rl.is_allowed("exp")

def test_token_bucket(r):
    rl = TokenBucketLimiter(r, capacity=3, refill_rate=1.0)
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert not rl.is_allowed("u1")  # empty
    time.sleep(1.1)
    assert rl.is_allowed("u1")  # refilled

def test_atomic_sliding_window(r):
    rl = AtomicSlidingWindow(r, limit=3, window_seconds=60)
    for _ in range(3):
        assert rl.is_allowed("u1")
    assert not rl.is_allowed("u1")

def test_distributed_keys(r):
    """Different users have independent limits."""
    rl = FixedWindowLimiter(r, limit=2, window_seconds=60)
    assert rl.is_allowed("user:a")
    assert rl.is_allowed("user:a")
    assert rl.is_allowed("user:b")
    assert rl.is_allowed("user:b")
    assert not rl.is_allowed("user:a")
    assert not rl.is_allowed("user:b")
    # user:c still allowed
    assert rl.is_allowed("user:c")

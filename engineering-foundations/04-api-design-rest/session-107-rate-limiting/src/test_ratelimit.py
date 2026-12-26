import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
from ratelimit import *

def test_fixed_window():
    rl = FixedWindowRateLimiter(limit=3, window_seconds=60)
    assert rl.is_allowed("user1")
    assert rl.is_allowed("user1")
    assert rl.is_allowed("user1")
    assert not rl.is_allowed("user1")  # limit reached
    assert rl.is_allowed("user2")  # different key

def test_sliding_window():
    rl = SlidingWindowRateLimiter(limit=3, window_seconds=1)
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert rl.is_allowed("u1")
    assert not rl.is_allowed("u1")
    time.sleep(1.1)  # window expires
    assert rl.is_allowed("u1")

def test_token_bucket():
    rl = TokenBucketRateLimiter(capacity=5, refill_rate=1.0)
    # Burst: 5 requests OK
    for _ in range(5):
        assert rl.is_allowed("u1")
    assert not rl.is_allowed("u1")  # bucket empty
    time.sleep(1.1)  # 1 token refilled
    assert rl.is_allowed("u1")

def test_rate_limit_headers():
    rl = SlidingWindowRateLimiter(limit=10, window_seconds=60)
    rl.is_allowed("u1")
    headers = rate_limit_headers(rl, "u1", 10, 60)
    assert headers["X-RateLimit-Limit"] == "10"
    assert headers["X-RateLimit-Remaining"] == "9"
    assert "Retry-After" in headers

def test_tiered():
    rl = TieredRateLimiter()
    # free tier: 100/hour
    for _ in range(100):
        assert rl.is_allowed("free-user", "free")
    assert not rl.is_allowed("free-user", "free")
    # pro tier: 1000/hour — same user different tier
    assert rl.is_allowed("free-user", "pro")

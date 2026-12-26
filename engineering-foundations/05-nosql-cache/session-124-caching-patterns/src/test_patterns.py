import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from patterns import *

@pytest.fixture
def setup():
    r = get_redis()
    db = Database()
    return r, db

def test_cache_aside(setup):
    r, db = setup
    cache = CacheAside(r, db)
    # First get → miss
    data, status = cache.get("user:1")
    assert status == "cache-miss" and data["name"] == "Ali"
    # Second get → hit
    data2, status2 = cache.get("user:1")
    assert status2 == "cache-hit"
    # DB reads: 1 (only first)
    assert db.reads == 1
    # Update → invalidates cache
    cache.set("user:1", {"name": "Ali Updated", "age": 31})
    data3, status3 = cache.get("user:1")
    assert status3 == "cache-miss"  # cache was invalidated
    assert data3["name"] == "Ali Updated"

def test_write_through(setup):
    r, db = setup
    cache = WriteThrough(r, db)
    # Write → both cache and DB
    cache.set("user:3", {"name": "New", "age": 20})
    assert db.data["user:3"]["name"] == "New"
    assert r.get("user:3") is not None
    # Get → hit
    data, status = cache.get("user:3")
    assert status == "cache-hit"

def test_write_behind(setup):
    r, db = setup
    cache = WriteBehind(r, db)
    # Write → cache only (pending)
    cache.set("user:4", {"name": "Async", "age": 22})
    assert "user:4" not in db.data  # not in DB yet
    assert r.get("user:4") is not None  # in cache
    # Flush → DB
    cache.flush()
    assert db.data["user:4"]["name"] == "Async"
    assert len(cache.pending_writes) == 0

def test_read_through(setup):
    r, db = setup
    cache = ReadThrough(r, db)
    data, status = cache.get("user:2")
    assert status == "cache-miss"
    # Now cached
    data2, status2 = cache.get("user:2")
    assert status2 == "cache-hit"
    # Not found
    data3, status3 = cache.get("user:999")
    assert status3 == "not-found"

def test_pattern_comparison(setup):
    """Compare write patterns for consistency."""
    r, db = setup
    # Cache-aside: write → DB + invalidate
    ca = CacheAside(r, db)
    ca.set("k1", {"v": 1})
    assert "k1" in db.data
    # Write-through: write → DB + cache
    wt = WriteThrough(r, db)
    wt.set("k2", {"v": 2})
    assert "k2" in db.data and r.get("k2") is not None
    # Write-behind: write → cache only until flush
    wb = WriteBehind(r, db)
    wb.set("k3", {"v": 3})
    assert "k3" not in db.data
    wb.flush()
    assert "k3" in db.data

import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from cache_layers import *

def test_multi_layer_cascade():
    mlc = MultiLayerCache()
    # First request — all miss → origin
    r1 = mlc.get("key1")
    assert r1["layer"] == "origin"
    assert mlc.origin.request_count == 1
    # Second request — browser hit
    r2 = mlc.get("key1")
    assert r2["layer"] == "browser"
    assert mlc.origin.request_count == 1  # no new origin request
    # Invalidate browser → CDN hit
    mlc.browser.delete("key1")
    r3 = mlc.get("key1")
    assert r3["layer"] == "cdn"
    assert mlc.origin.request_count == 1

def test_cache_stats():
    mlc = MultiLayerCache()
    mlc.get("a")
    mlc.get("a")  # browser hit
    mlc.get("b")  # origin
    stats = mlc.stats()
    assert stats["origin"] >= 1
    assert stats["browser"] >= 1
    assert stats["hit_rate"] > 0

def test_invalidation():
    mlc = MultiLayerCache()
    mlc.get("key")
    assert mlc.redis.get("key") is not None
    mlc.invalidate("key", ["redis"])
    assert mlc.redis.get("key") is None

def test_consistency_strategies():
    cache = DictStore()
    db = DictStore()
    queue = []

    # write-through
    CacheConsistency.write_through(cache, db, "k1", "v1")
    assert cache.get("k1") == "v1" and db.get("k1") == "v1"

    # write-back
    CacheConsistency.write_back(cache, db, "k2", "v2", queue)
    assert cache.get("k2") == "v2" and db.get("k2") is None
    assert queue == [("k2", "v2")]

    # cache-aside
    CacheConsistency.cache_aside(cache, db, "k3", "v3")
    assert db.get("k3") == "v3" and cache.get("k3") is None

    # write-around
    CacheConsistency.write_around(cache, db, "k4", "v4")
    assert db.get("k4") == "v4" and cache.get("k4") is None

def test_read_through():
    cache = DictStore()
    db = DictStore()
    db.set("k", "v")
    r1 = CacheConsistency.read_through(cache, db, "k")
    assert r1 == "v"
    assert cache.get("k") == "v"  # populated
    r2 = CacheConsistency.read_through(cache, db, "k")
    assert r2 == "v"

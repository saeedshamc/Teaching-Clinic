import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from eviction_lab import *

def test_noeviction_raises():
    sim = MemorySimulator(maxmemory_mb=1, policy="noeviction")
    # Fill memory
    for i in range(100):
        sim.set(f"key{i}", "x" * 10000)
    with pytest.raises(MemoryError):
        sim.set("overflow", "x" * 1000000)

def test_allkeys_lru():
    sim = MemorySimulator(maxmemory_mb=1, policy="allkeys-lru")
    # Add keys
    for i in range(50):
        sim.set(f"k{i}", "v" * 20000)
        time.sleep(0.01)
    # Access some to make them recent
    sim.get("k0")
    sim.get("k1")
    # Add more to trigger eviction
    for i in range(50, 100):
        sim.set(f"k{i}", "v" * 20000)
    # k0, k1 should survive (recently accessed)
    assert sim.get("k0") is not None
    assert sim.get("k1") is not None
    # Some early keys should be evicted
    assert len(sim.evicted_keys) > 0

def test_volatile_lru_only_ttl():
    sim = MemorySimulator(maxmemory_mb=1, policy="volatile-lru")
    # Non-TTL keys should never be evicted
    sim.set("persistent", "important", ttl=None)
    for i in range(100):
        sim.set(f"temp{i}", "v" * 20000, ttl=60)
    # persistent should survive
    assert sim.get("persistent") == "important"

def test_lfu_policy():
    sim = MemorySimulator(maxmemory_mb=1, policy="allkeys-lfu")
    sim.set("hot", "v" * 20000)
    sim.set("cold", "v" * 20000)
    # Access hot many times
    for _ in range(10):
        sim.get("hot")
    # Fill to trigger eviction
    for i in range(100):
        sim.set(f"k{i}", "v" * 20000)
    # hot should survive (high frequency)
    assert sim.get("hot") is not None

def test_memory_estimation():
    keys = [{"key": "user:1", "value": "data" * 100} for _ in range(1000)]
    result = estimate_memory_usage(keys)
    assert result["total_bytes"] > 0
    assert result["total_mb"] > 0
    assert result["per_key_avg"] > 0

def test_policy_recommendation():
    assert recommend_policy("cache") == "allkeys-lru"
    assert recommend_policy("queue") == "noeviction"
    assert recommend_policy("unknown") == "allkeys-lru"

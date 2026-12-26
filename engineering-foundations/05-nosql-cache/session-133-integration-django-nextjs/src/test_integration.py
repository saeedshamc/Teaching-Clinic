import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest, fakeredis

class FakeDjangoCache:
    def __init__(self):
        self.r = fakeredis.FakeRedis(decode_responses=True)
    def get(self, key):
        v = self.r.get(key)
        return json.loads(v) if v else None
    def set(self, key, value, timeout=None):
        self.r.set(key, json.dumps(value))
        if timeout: self.r.expire(key, timeout)
    def delete(self, key):
        self.r.delete(key)

def get_or_set(c, key, fetch_func, timeout=300):
    data = c.get(key)
    if data is not None:
        return data
    data = fetch_func()
    c.set(key, data, timeout)
    return data

def cache_key(prefix, *args):
    import hashlib
    raw = f"{prefix}:{':'.join(str(a) for a in args)}"
    return hashlib.md5(raw.encode()).hexdigest()[:16]

@pytest.fixture
def cache():
    return FakeDjangoCache()

def test_cache_aside_hit(cache):
    calls = []
    def fetch():
        calls.append(1)
        return {"data": "fresh"}
    r1 = get_or_set(cache, "k1", fetch, 60)
    assert r1 == {"data": "fresh"}
    assert len(calls) == 1
    r2 = get_or_set(cache, "k1", fetch, 60)
    assert r2 == {"data": "fresh"}
    assert len(calls) == 1

def test_cache_invalidation(cache):
    cache.set("patients:list", [{"id": 1}])
    cache.set("patients:detail:1", {"id": 1})
    cache.delete("patients:list")
    assert cache.get("patients:list") is None
    assert cache.get("patients:detail:1") is not None

def test_cache_key_consistency(cache):
    k1 = cache_key("patients", "list")
    k2 = cache_key("patients", "list")
    assert k1 == k2
    k3 = cache_key("patients", "detail", 1)
    assert k3 != k1

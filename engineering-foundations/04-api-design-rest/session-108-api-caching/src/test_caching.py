import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
from caching import *

def test_etag_generation():
    data1 = {"id": 1, "name": "Ali"}
    data2 = {"id": 1, "name": "Ali"}
    data3 = {"id": 1, "name": "Reza"}
    assert generate_etag(data1) == generate_etag(data2)  # same data → same etag
    assert generate_etag(data1) != generate_etag(data3)  # different → different etag
    assert weak_etag(data1).startswith("W/")

def test_cache_control():
    cc = CacheControl().public().max_age(300).immutable()
    assert cc.build() == "public, max-age=300, immutable"
    cc2 = CacheControl().private().no_cache()
    assert "private" in cc2.build() and "no-cache" in cc2.build()

def test_server_cache():
    cache = ServerCache()
    key = cache.key("GET", "/patients", {"page": 1})
    cache.set(key, [{"id": 1}], ttl=60)
    entry = cache.get(key)
    assert entry is not None and entry.data[0]["id"] == 1
    # Different params → different key
    key2 = cache.key("GET", "/patients", {"page": 2})
    assert cache.get(key2) is None

def test_conditional_request():
    cache = ServerCache()
    handler = ConditionalRequestHandler(cache)
    calls = []
    def fetch():
        calls.append(1)
        return [{"id": 1, "name": "Ali"}]
    # First request → 200 + ETag
    status, body, headers = handler.handle_get("GET", "/patients", {}, fetch)
    assert status == 200 and "ETag" in headers
    etag = headers["ETag"]
    # Second request with If-None-Match → 304
    status2, body2, headers2 = handler.handle_get(
        "GET", "/patients", {}, fetch, if_none_match=etag)
    assert status2 == 304
    assert len(calls) == 1  # fetch not called again

def test_cache_invalidation():
    cache = ServerCache()
    k1 = cache.key("GET", "/patients", {})
    k2 = cache.key("GET", "/patients/1", {})
    cache.set(k1, [], ttl=60)
    cache.set(k2, {}, ttl=60)
    CacheInvalidator.on_update(cache, "patients", 1)
    assert cache.get(k2) is None  # item invalidated
    assert cache.get(k1) is None  # list invalidated

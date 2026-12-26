import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from idempotency import *

def test_idempotent_replay():
    api = IdempotentAPI()
    calls = []
    def handler(payload):
        calls.append(payload)
        return 201, {"id": 1, "created": True}
    # First request
    s1, b1, h1 = api.handle("POST", "/api/v1/payments", "key-123", {"amount": 100}, handler)
    assert s1 == 201 and len(calls) == 1
    # Replay with same key
    s2, b2, h2 = api.handle("POST", "/api/v1/payments", "key-123", {"amount": 100}, handler)
    assert s2 == 201 and b2 == b1 and h2.get("Idempotent-Replay") == "true"
    assert len(calls) == 1  # handler NOT called again

def test_different_key_processes():
    api = IdempotentAPI()
    calls = []
    def handler(p): calls.append(p); return 201, {"id": len(calls)}
    api.handle("POST", "/pay", "k1", {}, handler)
    api.handle("POST", "/pay", "k2", {}, handler)
    assert len(calls) == 2

def test_get_not_cached():
    api = IdempotentAPI()
    calls = []
    def handler(p): calls.append(p); return 200, {"data": []}
    api.handle("GET", "/data", "key-1", {}, handler)
    api.handle("GET", "/data", "key-1", {}, handler)
    assert len(calls) == 2  # GET not idempotent-cached

def test_retry_logic():
    assert should_retry(503, 0, 3)
    assert should_retry(429, 1, 3)
    assert not should_retry(503, 3, 3)  # max retries
    assert not should_retry(400, 0, 3)  # client error
    assert is_idempotent_method("GET")
    assert is_idempotent_method("PUT")
    assert not is_idempotent_method("POST")
    assert retry_after_seconds({"Retry-After": "30"}) == 30.0
    assert backoff_delay(0) > 0

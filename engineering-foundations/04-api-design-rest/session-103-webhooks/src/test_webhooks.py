import pytest
import sys, os, json, hmac, hashlib; sys.path.insert(0, os.path.dirname(__file__))
from webhooks import *

@pytest.fixture
def manager():
    m = WebhookManager()
    # Mock HTTP post
    m._http_post = lambda url, body, headers: (200, "OK")
    return m

def test_subscribe_and_emit(manager):
    sub = manager.subscribe("https://example.com/hook", ["patient.created"], "secret123")
    deliveries = manager.emit("patient.created", {"id": 1, "name": "Ali"})
    assert len(deliveries) == 1
    d = deliveries[0]
    assert d.status == "delivered"
    assert d.response_code == 200
    assert d.payload["type"] == "patient.created"

def test_event_filtering(manager):
    manager.subscribe("https://a.com", ["patient.created"], "s1")
    manager.subscribe("https://b.com", ["payment.received"], "s2")
    deliveries = manager.emit("patient.created", {"id": 1})
    assert len(deliveries) == 1  # only patient.created sub

def test_signature(manager):
    sub = manager.subscribe("https://example.com", ["*"], "mysecret")
    deliveries = manager.emit("test.event", {"x": 1})
    d = deliveries[0]
    body = json.dumps(d.payload).encode()
    # verify signature
    expected = hmac.new(b"mysecret", body, hashlib.sha256).hexdigest()
    assert manager.verify_signature(body, f"sha256={expected}", "mysecret")
    assert not manager.verify_signature(body, "sha256=bad", "mysecret")

def test_failed_delivery_retry(manager):
    # First fail, then succeed
    call_count = [0]
    def flaky_post(url, body, headers):
        call_count[0] += 1
        return (500, "error") if call_count[0] == 1 else (200, "OK")
    manager._http_post = flaky_post
    manager.subscribe("https://example.com", ["*"], "s")
    deliveries = manager.emit("test", {})
    assert deliveries[0].status == "failed" or deliveries[0].status == "pending"
    # manual retry
    assert manager.retry_delivery(deliveries[0].id)
    assert manager.deliveries[deliveries[0].id].status == "delivered"

def test_unsubscribe(manager):
    sub = manager.subscribe("https://example.com", ["*"], "s")
    manager.unsubscribe(sub.id)
    deliveries = manager.emit("test", {})
    assert len(deliveries) == 0

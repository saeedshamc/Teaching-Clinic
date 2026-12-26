import sys, os, time; sys.path.insert(0, os.path.dirname(__file__))
import pytest, fakeredis
from session_store import SessionStore

@pytest.fixture
def store():
    return SessionStore(fakeredis.FakeRedis(decode_responses=True), ttl_seconds=5)

def test_create_and_get(store):
    sid = store.create("user1", {"role": "admin"})
    assert sid and len(sid) > 20
    sess = store.get(sid)
    assert sess["user_id"] == "user1"
    assert sess["data"]["role"] == "admin"

def test_get_missing(store):
    assert store.get("nonexistent") is None

def test_update(store):
    sid = store.create("user1", {"a": 1})
    assert store.update(sid, {"b": 2})
    sess = store.get(sid)
    assert sess["data"] == {"a": 1, "b": 2}
    assert not store.update("nonexistent", {"x": 1})

def test_destroy(store):
    sid = store.create("user1")
    assert store.destroy(sid)
    assert store.get(sid) is None

def test_destroy_all_for_user(store):
    s1 = store.create("user1")
    s2 = store.create("user1")
    s3 = store.create("user2")
    count = store.destroy_all_for_user("user1")
    assert count == 2
    assert store.get(s1) is None and store.get(s2) is None
    assert store.get(s3) is not None

def test_expiry(store):
    sid = store.create("user1")
    time.sleep(6)  # past TTL
    assert store.get(sid) is None

def test_ttl_refresh(store):
    sid = store.create("user1")
    r = fakeredis.FakeRedis(decode_responses=True)
    # store uses its own redis; check via touch
    assert store.touch(sid)
    assert not store.touch("missing")

import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from invalidation import *

@pytest.fixture
def r():
    return get_redis()

def test_ttl_invalidation(r):
    inv = TTLInvalidation(r, ttl=60)
    inv.set("k1", {"v": 1})
    assert inv.get("k1") == {"v": 1}
    assert r.ttl("k1") > 0

def test_write_invalidate(r):
    db = {}
    inv = WriteInvalidate(r, db)
    inv.set("k1", {"v": 1})
    # First get → miss (cache invalidated)
    data, status = inv.get("k1")
    assert status == "miss" and data == {"v": 1}
    # Second get → hit
    data2, status2 = inv.get("k1")
    assert status2 == "hit"
    # Update → invalidate
    inv.set("k1", {"v": 2})
    data3, status3 = inv.get("k1")
    assert status3 == "miss" and data3 == {"v": 2}

def test_version_invalidation(r):
    inv = VersionInvalidation(r)
    inv.set("k1", {"v": 1})
    assert inv.get("k1") == {"v": 1}
    # Invalidate → version bump
    inv.invalidate("k1")
    assert inv.get("k1") is None  # old version key orphaned
    # Set new value
    inv.set("k1", {"v": 2})
    assert inv.get("k1") == {"v": 2}

def test_tag_invalidation(r):
    inv = TagInvalidation(r)
    inv.set("patient:1", {"name": "Ali"}, tags=["patients", "active"])
    inv.set("patient:2", {"name": "Reza"}, tags=["patients", "active"])
    inv.set("doctor:1", {"name": "Dr. Smith"}, tags=["doctors"])
    assert inv.get("patient:1") == {"name": "Ali"}
    # Invalidate all "patients" tag
    inv.invalidate_tag("patients")
    assert inv.get("patient:1") is None
    assert inv.get("patient:2") is None
    assert inv.get("doctor:1") == {"name": "Dr. Smith"}  # unaffected

def test_event_invalidation(r):
    inv = EventInvalidation(r)
    r.set("patient:1", "data1")
    r.set("patient:1:appointments", "appts")
    r.set("patient:1:visits", "visits")
    r.set("other:key", "other")
    # Publish event → invalidate related keys
    inv.on_patient_update("1")
    assert r.get("patient:1") is None
    assert r.get("patient:1:appointments") is None
    assert r.get("other:key") == "other"  # unaffected

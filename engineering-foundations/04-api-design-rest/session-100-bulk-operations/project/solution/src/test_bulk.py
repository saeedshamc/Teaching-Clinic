import pytest
import sys, os; sys.path.insert(0, os.path.dirname(__file__))
from bulk import *

@pytest.fixture
def store():
    return {1: {"id": 1, "name": "existing"}}

def test_bulk_create(store):
    bp = BulkProcessor(store)
    result = bp.create_many([{"name": "a"}, {"name": "b"}, {}])  # 3rd missing name
    assert result.total == 3
    assert result.succeeded == 2 and result.failed == 1
    assert result.results[2].status == "error"
    assert len(store) == 3  # 2 new + 1 existing

def test_bulk_update(store):
    bp = BulkProcessor(store)
    result = bp.update_many([{"id": 1, "name": "updated"}, {"id": 99, "name": "x"}])
    assert result.succeeded == 1 and result.failed == 1
    assert store[1]["name"] == "updated"

def test_bulk_delete(store):
    bp = BulkProcessor(store)
    bp.create_many([{"name": "a"}, {"name": "b"}])
    ids = list(store.keys())
    result = bp.delete_many(ids)
    assert result.succeeded == len(ids)
    assert len(store) == 0

def test_batch_limit(store):
    bp = BulkProcessor(store)
    try:
        bp.create_many([{"name": f"i{i}"} for i in range(101)])
        assert False
    except ValueError as e:
        assert "max" in str(e)

def test_atomic_create(store):
    bp = TransactionalBulkProcessor(store)
    # all valid
    r = bp.create_many_atomic([{"name": "x"}, {"name": "y"}])
    assert r.succeeded == 2
    # one invalid → rollback
    before = len(store)
    r = bp.create_many_atomic([{"name": "z"}, {}])
    assert r.failed == 2 and r.succeeded == 0
    assert len(store) == before  # rolled back

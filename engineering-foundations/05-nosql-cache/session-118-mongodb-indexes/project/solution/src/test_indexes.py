import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from indexes import *

@pytest.fixture
def db():
    d = get_db()
    seed_patients(d, 100)
    return d

def test_single_index(db):
    info = create_single_index(db)
    assert "email_1" in info

def test_compound_index(db):
    info = create_compound_index(db)
    assert any("status" in k for k in info)

def test_ttl_index():
    db = get_db()
    info = create_ttl_index(db)
    assert "expires_at_1" in info

def test_text_index(db):
    info = create_text_index(db)
    assert any("text" in str(v) for v in info.values())

def test_query_with_index(db):
    create_compound_index(db)
    # Query matching index prefix
    results = list(db.patients.find({"status": "active", "city": "Tehran"}).limit(5))
    assert len(results) > 0

def test_esr_rule():
    # Equality on status, sort by age, range on last_visit
    idx = esr_recommendation(
        {"status": "active", "last_visit": {"$gte": "2025-01-01"}},
        sort_field="age"
    )
    assert idx[0] == "status"  # equality first
    assert "age" in idx        # sort second
    assert "last_visit" in idx # range last

def test_index_stats(db):
    create_single_index(db)
    stats = index_stats(db)
    assert stats["count"] == 100
    assert len(stats["indexes"]) >= 2  # _id + email

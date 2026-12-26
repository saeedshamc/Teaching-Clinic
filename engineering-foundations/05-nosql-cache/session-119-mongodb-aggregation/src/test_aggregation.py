import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from aggregation import *

@pytest.fixture
def db():
    d = get_db()
    seed_appointments(d, 100)
    return d

def test_count_by_status(db):
    results = count_by_status(db)
    assert len(results) == 4  # 4 statuses
    assert sum(r["count"] for r in results) == 100
    assert results[0]["count"] >= results[-1]["count"]  # sorted desc

def test_revenue_by_doctor(db):
    results = total_revenue_by_doctor(db)
    assert len(results) == 4  # 4 doctors
    assert all("revenue" in r for r in results)
    assert results[0]["revenue"] >= results[-1]["revenue"]

def test_avg_fee(db):
    results = avg_fee_by_status(db)
    assert len(results) == 4
    for r in results:
        assert "avg_fee" in r and "max_fee" in r

def test_daily_appointments(db):
    results = daily_appointments(db)
    assert len(results) <= 10
    assert all("count" in r and "total_fee" in r for r in results)

def test_top_patients(db):
    results = top_patients(db)
    assert len(results) == 10
    assert results[0]["spent"] >= results[-1]["spent"]

def test_lookup(db):
    results = pipeline_lookup(db)
    assert len(results) > 0
    assert "patient_name" in results[0]
    assert results[0]["patient_name"].startswith("Patient")

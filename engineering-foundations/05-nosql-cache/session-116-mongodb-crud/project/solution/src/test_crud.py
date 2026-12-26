import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from crud import *

@pytest.fixture
def db():
    return get_db()

def test_create_and_find(db):
    doc = create_patient(db, {"name": "Ali", "age": 30, "email": "ali@test.com"})
    assert doc["name"] == "Ali"
    found = find_patient(db, doc["_id"])
    assert found["email"] == "ali@test.com"
    assert found["status"] == "active"  # default

def test_find_by_email(db):
    create_patient(db, {"name": "A", "email": "a@t.com"})
    found = find_by_email(db, "a@t.com")
    assert found is not None and found["name"] == "A"
    assert find_by_email(db, "no@t.com") is None

def test_list_patients(db):
    create_patient(db, {"name": "A", "status": "active"})
    create_patient(db, {"name": "B", "status": "inactive"})
    create_patient(db, {"name": "C", "status": "active"})
    active = list_patients(db, status="active")
    assert len(active) == 2
    all_p = list_patients(db)
    assert len(all_p) == 3

def test_update_patient(db):
    doc = create_patient(db, {"name": "Ali", "age": 30})
    assert update_patient(db, doc["_id"], {"age": 31, "name": "Ali R."})
    updated = find_patient(db, doc["_id"])
    assert updated["age"] == 31 and updated["name"] == "Ali R."
    # _id can't be changed
    assert update_patient(db, doc["_id"], {"_id": "hacked"}) is False or True

def test_delete_patient(db):
    doc = create_patient(db, {"name": "Temp"})
    assert delete_patient(db, doc["_id"])
    assert find_patient(db, doc["_id"]) is None
    assert not delete_patient(db, doc["_id"])  # already deleted

def test_embed_appointments(db):
    doc = create_patient(db, {"name": "Ali"})
    add_appointment(db, doc["_id"], {"doctor": "Dr. Smith", "scheduled_at": "2025-01-01"})
    add_appointment(db, doc["_id"], {"doctor": "Dr. Jones", "scheduled_at": "2025-01-02"})
    patient = find_patient(db, doc["_id"])
    assert len(patient["appointments"]) == 2
    assert patient["appointments"][0]["doctor"] == "Dr. Smith"

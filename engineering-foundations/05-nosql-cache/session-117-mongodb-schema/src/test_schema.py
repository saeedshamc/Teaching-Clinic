import sys, os; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from schema import *

@pytest.fixture
def db():
    return get_db()

def test_embed_pattern(db):
    patient = embed_pattern(db)
    assert len(patient["appointments"]) == 2
    # Query embedded
    found = db.patients.find_one({"appointments.doctor": "Dr. Smith"})
    assert found["name"] == "Ali"

def test_reference_pattern(db):
    order = reference_pattern(db)
    assert order["items"][0]["product_id"] == "prod1"
    # Lookup product
    product = db.products.find_one({"_id": "prod1"})
    assert product["name"] == "Widget"

def test_bucket_pattern(db):
    bucket = bucket_pattern(db)
    assert len(bucket["events"]) == 100
    assert bucket["_id"] == "events_2025-01-01_10"

def test_subset_pattern(db):
    product = subset_pattern(db)
    assert len(product["top_reviews"]) == 2
    # Full reviews available separately
    all_reviews = list(db.reviews.find({"product_id": "prod1"}))
    assert len(all_reviews) == 3

def test_schema_validator():
    schema = {
        "name": {"type": "string", "required": True},
        "age": {"type": "int", "min": 0, "max": 150},
        "status": {"type": "string", "enum": ["active", "inactive"], "default": "active"},
        "tags": {"type": "list"},
    }
    v = SchemaValidator(schema)
    # valid
    assert v.validate({"name": "Ali", "age": 30, "status": "active"}) == []
    # missing required
    errors = v.validate({"age": 30})
    assert any("name" in e for e in errors)
    # wrong type
    errors = v.validate({"name": "Ali", "age": "thirty"})
    assert any("age" in e for e in errors)
    # out of range
    errors = v.validate({"name": "Ali", "age": 200})
    assert any("max" in e for e in errors)
    # defaults
    doc = v.apply_defaults({"name": "Ali"})
    assert doc["status"] == "active"

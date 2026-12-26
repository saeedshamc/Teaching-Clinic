"""MongoDB schema design patterns: embedding, referencing, bucketing."""
import mongomock
from datetime import datetime

def get_db():
    return mongomock.MongoClient().clinic

# ---------- Pattern 1: Embed (one-to-few) ----------

def embed_pattern(db):
    """Patient with embedded appointments — good for few, read-together."""
    patient = {
        "_id": "p1",
        "name": "Ali",
        "appointments": [
            {"doctor": "Dr. Smith", "date": "2025-01-01", "status": "completed"},
            {"doctor": "Dr. Jones", "date": "2025-02-01", "status": "scheduled"},
        ]
    }
    db.patients.insert_one(patient)
    return patient

# ---------- Pattern 2: Reference (one-to-many) ----------

def reference_pattern(db):
    """Orders reference products — many-to-many, large child docs."""
    product = {"_id": "prod1", "name": "Widget", "price": 10.0, "description": "A widget" * 100}
    db.products.insert_one(product)
    order = {
        "_id": "ord1", "customer": "Ali",
        "items": [{"product_id": "prod1", "quantity": 2, "price": 10.0}]
    }
    db.orders.insert_one(order)
    return order

# ---------- Pattern 3: Bucket (time-series) ----------

def bucket_pattern(db):
    """Events bucketed by hour — bounded array size."""
    bucket = {
        "_id": "events_2025-01-01_10",  # hour bucket
        "hour": "2025-01-01T10:00:00Z",
        "events": []
    }
    # Add events to bucket
    for i in range(100):
        bucket["events"].append({"type": "click", "ts": i})
    db.event_buckets.insert_one(bucket)
    return bucket

# ---------- Pattern 4: Subset (partial copy) ----------

def subset_pattern(db):
    """Product embeds top reviews — subset of full review data."""
    product = {
        "_id": "prod1", "name": "Widget",
        "top_reviews": [
            {"rating": 5, "text": "Great!"},
            {"rating": 4, "text": "Good"},
        ]
    }
    db.products.insert_one(product)
    # Full reviews in separate collection
    db.reviews.insert_many([
        {"_id": "r1", "product_id": "prod1", "rating": 5, "text": "Great!"},
        {"_id": "r2", "product_id": "prod1", "rating": 4, "text": "Good"},
        {"_id": "r3", "product_id": "prod1", "rating": 3, "text": "OK"},
    ])
    return product

# ---------- Schema Validator ----------

class SchemaValidator:
    """Validate documents against schema definition."""

    def __init__(self, schema: dict):
        """schema: {field: {type, required, default, enum}}"""
        self.schema = schema

    def validate(self, doc: dict) -> list[str]:
        errors = []
        for field, rules in self.schema.items():
            required = rules.get("required", False)
            if required and field not in doc:
                errors.append(f"{field}: required")
                continue
            if field not in doc: continue
            val = doc[field]
            expected = rules.get("type")
            type_map = {
                "string": str, "int": int, "float": (int, float),
                "bool": bool, "list": list, "dict": dict,
            }
            if expected and not isinstance(val, type_map.get(expected, object)):
                errors.append(f"{field}: expected {expected}, got {type(val).__name__}")
            if "enum" in rules and val not in rules["enum"]:
                errors.append(f"{field}: must be one of {rules['enum']}")
            if "min" in rules and isinstance(val, (int, float)) and val < rules["min"]:
                errors.append(f"{field}: min {rules['min']}")
            if "max" in rules and isinstance(val, (int, float)) and val > rules["max"]:
                errors.append(f"{field}: max {rules['max']}")
        return errors

    def apply_defaults(self, doc: dict) -> dict:
        for field, rules in self.schema.items():
            if field not in doc and "default" in rules:
                doc[field] = rules["default"]
        return doc

"""MongoDB indexes: single, compound, TTL, text, covered queries."""
import mongomock
from datetime import datetime, timedelta

def get_db():
    return mongomock.MongoClient().clinic

def seed_patients(db, count=1000):
    """Seed test data."""
    docs = []
    for i in range(count):
        docs.append({
            "name": f"Patient {i}",
            "email": f"patient{i}@test.com",
            "age": 20 + (i % 50),
            "status": "inactive" if i % 7 == 0 else "active",
            "city": ["Tehran", "Isfahan", "Shiraz"][i % 3],
            "last_visit": datetime.utcnow() - timedelta(days=i % 365),
        })
    db.patients.insert_many(docs)

# ---------- Index types ----------

def create_single_index(db):
    """Single field index."""
    db.patients.create_index("email", unique=True)
    return db.patients.index_information()

def create_compound_index(db):
    """Compound index — ESR rule: Equality, Sort, Range."""
    # Query pattern: status=active AND city=Tehran, sort by age
    db.patients.create_index([("status", 1), ("city", 1), ("age", -1)])
    return db.patients.index_information()

def create_ttl_index(db):
    """TTL index — auto-delete after expiry."""
    db.sessions.create_index("expires_at", expireAfterSeconds=0)
    return db.sessions.index_information()

def create_text_index(db):
    """Text index for full-text search."""
    db.patients.create_index([("name", "text"), ("email", "text")])
    return db.patients.index_information()

# ---------- Query analysis ----------

def explain_query(db, query: dict, sort: list = None):
    """Explain query plan."""
    cursor = db.patients.find(query)
    if sort: cursor = cursor.sort(sort)
    return cursor.explain()

def index_stats(db):
    """Get index statistics."""
    return {
        "indexes": db.patients.index_information(),
        "count": db.patients.count_documents({}),
    }

# ---------- ESR Rule ----------

def esr_recommendation(query_fields: dict, sort_field: str = None) -> list:
    """Recommend index fields per ESR rule.
    E = Equality, S = Sort, R = Range.
    """
    equality = []
    range_fields = []
    for field, op in query_fields.items():
        if isinstance(op, dict):  # range operator like $gte
            range_fields.append(field)
        else:
            equality.append(field)
    index = equality[:]
    if sort_field and sort_field not in index:
        index.append(sort_field)
    index.extend(range_fields)
    return index

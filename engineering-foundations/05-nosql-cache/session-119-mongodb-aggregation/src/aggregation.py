"""MongoDB aggregation pipeline operations."""
import mongomock
from datetime import datetime

def get_db():
    return mongomock.MongoClient().clinic

def seed_appointments(db, count=500):
    """Seed appointment data for analytics."""
    doctors = ["Dr. Smith", "Dr. Jones", "Dr. Brown", "Dr. Davis"]
    statuses = ["completed", "scheduled", "cancelled", "no_show"]
    docs = []
    for i in range(count):
        docs.append({
            "patient_id": f"p{i % 50}",
            "doctor": doctors[(i // 4) % 4],
            "status": statuses[i % 4],
            "fee": 50 + (i % 100),
            "date": datetime(2025, 1, (i % 28) + 1, i % 24),
        })
    db.appointments.insert_many(docs)

# ---------- Pipeline stages ----------

def count_by_status(db):
    """$group + $count: appointments per status."""
    return list(db.appointments.aggregate([
        {"$group": {"_id": "$status", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}},
    ]))

def total_revenue_by_doctor(db):
    """$group + $sum: revenue per doctor."""
    return list(db.appointments.aggregate([
        {"$match": {"status": "completed"}},
        {"$group": {"_id": "$doctor", "revenue": {"$sum": "$fee"}, "count": {"$sum": 1}}},
        {"$sort": {"revenue": -1}},
    ]))

def avg_fee_by_status(db):
    """$group + $avg."""
    return list(db.appointments.aggregate([
        {"$group": {"_id": "$status", "avg_fee": {"$avg": "$fee"}, "max_fee": {"$max": "$fee"}}},
    ]))

def daily_appointments(db):
    """$group by date with $dateToString."""
    return list(db.appointments.aggregate([
        {"$group": {
            "_id": {"$dateToString": {"format": "%Y-%m-%d", "date": "$date"}},
            "count": {"$sum": 1},
            "total_fee": {"$sum": "$fee"},
        }},
        {"$sort": {"_id": 1}},
        {"$limit": 10},
    ]))

def top_patients(db):
    """$sort + $group + $top accumulation."""
    return list(db.appointments.aggregate([
        {"$group": {"_id": "$patient_id", "visits": {"$sum": 1}, "spent": {"$sum": "$fee"}}},
        {"$sort": {"spent": -1}},
        {"$limit": 10},
    ]))

def pipeline_lookup(db):
    """$lookup: join appointments with patients."""
    # Create patients collection
    db.patients.insert_many([
        {"_id": f"p{i}", "name": f"Patient {i}"} for i in range(10)
    ])
    return list(db.appointments.aggregate([
        {"$match": {"patient_id": {"$in": [f"p{i}" for i in range(5)]}}},
        {"$lookup": {
            "from": "patients",
            "localField": "patient_id",
            "foreignField": "_id",
            "as": "patient",
        }},
        {"$unwind": "$patient"},
        {"$project": {"patient_name": "$patient.name", "doctor": 1, "fee": 1}},
        {"$limit": 5},
    ]))

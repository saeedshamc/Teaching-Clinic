"""MongoDB CRUD operations (tested with mongomock — same API as pymongo)."""
import mongomock
from datetime import datetime

def get_db():
    """Get mock MongoDB database. In production: MongoClient('mongodb://...').clinic"""
    client = mongomock.MongoClient()
    return client.clinic

def create_patient(db, data: dict) -> dict:
    """Insert a patient document."""
    doc = {
        "name": data["name"],
        "age": data.get("age"),
        "email": data.get("email"),
        "status": data.get("status", "active"),
        "created_at": datetime.utcnow(),
    }
    result = db.patients.insert_one(doc)
    doc["_id"] = result.inserted_id
    return doc

def find_patient(db, patient_id) -> dict | None:
    return db.patients.find_one({"_id": patient_id})

def find_by_email(db, email: str) -> dict | None:
    return db.patients.find_one({"email": email})

def list_patients(db, status: str = None, limit: int = 20, skip: int = 0) -> list:
    query = {}
    if status: query["status"] = status
    return list(db.patients.find(query).limit(limit).skip(skip))

def update_patient(db, patient_id, updates: dict) -> bool:
    """Update patient fields."""
    updates.pop("_id", None)  # never update _id
    result = db.patients.update_one(
        {"_id": patient_id},
        {"$set": updates}
    )
    return result.modified_count > 0

def delete_patient(db, patient_id) -> bool:
    result = db.patients.delete_one({"_id": patient_id})
    return result.deleted_count > 0

def add_appointment(db, patient_id, appointment: dict) -> dict:
    """Embed appointment in patient document (embedding pattern)."""
    appt = {
        "doctor": appointment["doctor"],
        "scheduled_at": appointment.get("scheduled_at"),
        "status": "scheduled",
    }
    db.patients.update_one(
        {"_id": patient_id},
        {"$push": {"appointments": appt}}
    )
    return appt

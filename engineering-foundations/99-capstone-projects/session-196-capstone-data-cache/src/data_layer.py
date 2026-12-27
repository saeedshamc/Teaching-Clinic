"""Capstone: Data layer and cache implementation.

Implements repository pattern with caching, PostgreSQL schema validation,
MongoDB document models, and Redis cache strategies.
"""
import json
import time
from dataclasses import dataclass, field
from enum import Enum
from typing import Optional, Any


# ─── Domain Models ────────────────────────────────────────────────

class AppointmentStatus(Enum):
    SCHEDULED = "scheduled"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"


@dataclass
class Patient:
    id: Optional[int] = None
    name: str = ""
    email: str = ""
    phone: str = ""
    date_of_birth: str = ""

    def to_dict(self) -> dict:
        return {
            "id": self.id, "name": self.name, "email": self.email,
            "phone": self.phone, "date_of_birth": self.date_of_birth,
        }

    @classmethod
    def from_dict(cls, d: dict) -> "Patient":
        return cls(
            id=d.get("id"), name=d.get("name", ""), email=d.get("email", ""),
            phone=d.get("phone", ""), date_of_birth=d.get("date_of_birth", ""),
        )

    def validate(self) -> list[str]:
        errors = []
        if not self.name.strip():
            errors.append("name is required")
        if "@" not in self.email:
            errors.append("email is invalid")
        if len(self.phone) < 7:
            errors.append("phone is too short")
        return errors


@dataclass
class Appointment:
    id: Optional[int] = None
    patient_id: int = 0
    doctor_id: int = 0
    date_time: str = ""
    status: AppointmentStatus = AppointmentStatus.SCHEDULED
    notes: str = ""

    def to_dict(self) -> dict:
        return {
            "id": self.id, "patient_id": self.patient_id,
            "doctor_id": self.doctor_id, "date_time": self.date_time,
            "status": self.status.value, "notes": self.notes,
        }

    @classmethod
    def from_dict(cls, d: dict) -> "Appointment":
        return cls(
            id=d.get("id"), patient_id=d.get("patient_id", 0),
            doctor_id=d.get("doctor_id", 0), date_time=d.get("date_time", ""),
            status=AppointmentStatus(d.get("status", "scheduled")),
            notes=d.get("notes", ""),
        )

    def validate(self) -> list[str]:
        errors = []
        if self.patient_id <= 0:
            errors.append("patient_id is required")
        if self.doctor_id <= 0:
            errors.append("doctor_id is required")
        if not self.date_time:
            errors.append("date_time is required")
        return errors


@dataclass
class AuditLog:
    user_id: str = ""
    action: str = ""
    entity_type: str = ""
    entity_id: str = ""
    ip_address: str = ""
    timestamp: str = ""

    def to_dict(self) -> dict:
        return {
            "user_id": self.user_id, "action": self.action,
            "entity_type": self.entity_type, "entity_id": self.entity_id,
            "ip_address": self.ip_address, "timestamp": self.timestamp,
        }


# ─── In-Memory Data Stores (simulate DB for testing) ────────────

class InMemoryPostgres:
    """Simulates PostgreSQL with tables and basic queries."""

    def __init__(self):
        self.tables: dict[str, list[dict]] = {
            "patients": [], "appointments": [], "doctors": [], "users": [],
        }
        self._next_id = {"patients": 1, "appointments": 1, "doctors": 1, "users": 1}

    def insert(self, table: str, row: dict) -> dict:
        row = dict(row)
        row["id"] = self._next_id[table]
        self._next_id[table] += 1
        self.tables[table].append(row)
        return row

    def get(self, table: str, id_: int) -> Optional[dict]:
        for row in self.tables[table]:
            if row["id"] == id_:
                return dict(row)
        return None

    def find(self, table: str, **filters) -> list[dict]:
        results = []
        for row in self.tables[table]:
            if all(row.get(k) == v for k, v in filters.items()):
                results.append(dict(row))
        return results

    def update(self, table: str, id_: int, updates: dict) -> Optional[dict]:
        for i, row in enumerate(self.tables[table]):
            if row["id"] == id_:
                self.tables[table][i] = {**row, **updates, "id": id_}
                return dict(self.tables[table][i])
        return None

    def delete(self, table: str, id_: int) -> bool:
        for i, row in enumerate(self.tables[table]):
            if row["id"] == id_:
                del self.tables[table][i]
                return True
        return False


class InMemoryMongoDB:
    """Simulates MongoDB collections for logs/analytics."""

    def __init__(self):
        self.collections: dict[str, list[dict]] = {
            "audit_logs": [], "notifications": [], "analytics_events": [],
        }

    def insert_one(self, collection: str, doc: dict) -> dict:
        doc = dict(doc)
        doc["_id"] = len(self.collections[collection]) + 1
        self.collections[collection].append(doc)
        return doc

    def find(self, collection: str, **filters) -> list[dict]:
        results = []
        for doc in self.collections[collection]:
            if all(doc.get(k) == v for k, v in filters.items()):
                results.append(dict(doc))
        return results


class InMemoryRedis:
    """Simulates Redis with TTL support."""

    def __init__(self):
        self.data: dict[str, tuple[Any, Optional[float]]] = {}

    def set(self, key: str, value: Any, ttl: int = None) -> bool:
        expiry = time.time() + ttl if ttl else None
        self.data[key] = (value, expiry)
        return True

    def get(self, key: str) -> Optional[Any]:
        if key not in self.data:
            return None
        value, expiry = self.data[key]
        if expiry and time.time() > expiry:
            del self.data[key]
            return None
        return value

    def delete(self, key: str) -> int:
        return 1 if self.data.pop(key, None) is not None else 0

    def exists(self, key: str) -> bool:
        return self.get(key) is not None

    def keys(self, pattern: str) -> list[str]:
        import fnmatch
        return [k for k in self.data if fnmatch.fnmatch(k, pattern)]

    def expire(self, key: str, ttl: int) -> bool:
        if key not in self.data:
            return False
        value, _ = self.data[key]
        self.data[key] = (value, time.time() + ttl)
        return True

    def incr(self, key: str) -> int:
        current = self.get(key) or 0
        new_val = current + 1
        self.set(key, new_val)
        return new_val


# ─── Cache Layer ──────────────────────────────────────────────────

class CacheAside:
    """Cache-aside pattern: check cache → DB → store."""

    def __init__(self, cache: InMemoryRedis, db: InMemoryPostgres):
        self.cache = cache
        self.db = db
        self.hits = 0
        self.misses = 0

    def get_patient(self, patient_id: int) -> Optional[Patient]:
        cache_key = f"cache:patient:{patient_id}"
        cached = self.cache.get(cache_key)
        if cached is not None:
            self.hits += 1
            return Patient.from_dict(json.loads(cached))

        self.misses += 1
        row = self.db.get("patients", patient_id)
        if row:
            patient = Patient.from_dict(row)
            self.cache.set(cache_key, json.dumps(patient.to_dict()), ttl=300)
            return patient
        return None

    def invalidate_patient(self, patient_id: int) -> None:
        self.cache.delete(f"cache:patient:{patient_id}")

    def get_stats(self) -> dict:
        total = self.hits + self.misses
        return {
            "hits": self.hits, "misses": self.misses,
            "hit_rate": self.hits / total if total else 0.0,
        }


class WriteThrough:
    """Write-through: write to both cache and DB."""

    def __init__(self, cache: InMemoryRedis, db: InMemoryPostgres):
        self.cache = cache
        self.db = db

    def update_patient(self, patient_id: int, updates: dict) -> Optional[Patient]:
        row = self.db.update("patients", patient_id, updates)
        if row:
            patient = Patient.from_dict(row)
            self.cache.set(
                f"cache:patient:{patient_id}",
                json.dumps(patient.to_dict()), ttl=300
            )
            return patient
        return None


class RateLimiter:
    """Sliding window rate limiter using Redis."""

    def __init__(self, cache: InMemoryRedis, limit: int = 100, window: int = 60):
        self.cache = cache
        self.limit = limit
        self.window = window

    def check(self, key: str) -> tuple[bool, int]:
        """Returns (allowed, remaining)."""
        cache_key = f"rate_limit:{key}"
        count = self.cache.get(cache_key) or 0
        if count >= self.limit:
            return False, 0
        self.cache.set(cache_key, count + 1, ttl=self.window)
        return True, self.limit - count - 1

    def reset(self, key: str) -> None:
        self.cache.delete(f"rate_limit:{key}")


# ─── Repository Layer ─────────────────────────────────────────────

class PatientRepository:
    """Repository pattern for Patient entity with caching."""

    def __init__(self, db: InMemoryPostgres, cache_aside: CacheAside):
        self.db = db
        self.cache_aside = cache_aside

    def create(self, patient: Patient) -> Patient:
        errors = patient.validate()
        if errors:
            raise ValueError(f"Validation errors: {', '.join(errors)}")
        row = self.db.insert("patients", patient.to_dict())
        patient.id = row["id"]
        return patient

    def get(self, patient_id: int) -> Optional[Patient]:
        return self.cache_aside.get_patient(patient_id)

    def update(self, patient_id: int, updates: dict) -> Optional[Patient]:
        row = self.db.update("patients", patient_id, updates)
        if row:
            self.cache_aside.invalidate_patient(patient_id)
            return Patient.from_dict(row)
        return None

    def delete(self, patient_id: int) -> bool:
        self.cache_aside.invalidate_patient(patient_id)
        return self.db.delete("patients", patient_id)

    def list_all(self, limit: int = 50, offset: int = 0) -> list[Patient]:
        rows = self.db.tables["patients"]
        page = rows[offset:offset + limit]
        return [Patient.from_dict(r) for r in page]

    def search_by_email(self, email: str) -> list[Patient]:
        rows = self.db.find("patients", email=email)
        return [Patient.from_dict(r) for r in rows]


class AppointmentRepository:
    """Repository for Appointment with conflict detection."""

    def __init__(self, db: InMemoryPostgres, cache: InMemoryRedis):
        self.db = db
        self.cache = cache

    def create(self, appointment: Appointment) -> Appointment:
        errors = appointment.validate()
        if errors:
            raise ValueError(f"Validation errors: {', '.join(errors)}")

        # Check for conflicts: same doctor, same time slot
        existing = self.db.find("appointments",
                                doctor_id=appointment.doctor_id,
                                date_time=appointment.date_time,
                                status="scheduled")
        if existing:
            raise ValueError("Doctor already has an appointment at this time")

        row = self.db.insert("appointments", appointment.to_dict())
        appointment.id = row["id"]

        # Invalidate cache for this date
        date_key = appointment.date_time.split("T")[0]
        self.cache.delete(f"cache:appointments:{date_key}")
        return appointment

    def get(self, appointment_id: int) -> Optional[Appointment]:
        row = self.db.get("appointments", appointment_id)
        return Appointment.from_dict(row) if row else None

    def cancel(self, appointment_id: int) -> Optional[Appointment]:
        appt = self.get(appointment_id)
        if appt and appt.status != AppointmentStatus.CANCELLED:
            row = self.db.update("appointments", appointment_id,
                                 {"status": "cancelled"})
            if row:
                date_key = row["date_time"].split("T")[0]
                self.cache.delete(f"cache:appointments:{date_key}")
                return Appointment.from_dict(row)
        return appt

    def get_appointments_for_date(self, date: str) -> list[Appointment]:
        cache_key = f"cache:appointments:{date}"
        cached = self.cache.get(cache_key)
        if cached is not None:
            return [Appointment.from_dict(a) for a in json.loads(cached)]

        rows = [r for r in self.db.tables["appointments"]
                if r["date_time"].startswith(date)]
        appointments = [Appointment.from_dict(r) for r in rows]
        self.cache.set(cache_key, json.dumps([a.to_dict() for a in appointments]), ttl=60)
        return appointments


class AuditLogger:
    """Audit logging to MongoDB."""

    def __init__(self, mongo: InMemoryMongoDB):
        self.mongo = mongo

    def log(self, user_id: str, action: str, entity_type: str,
            entity_id: str, ip_address: str = "") -> AuditLog:
        import datetime
        log = AuditLog(
            user_id=user_id, action=action, entity_type=entity_type,
            entity_id=str(entity_id), ip_address=ip_address,
            timestamp=datetime.datetime.utcnow().isoformat() + "Z",
        )
        self.mongo.insert_one("audit_logs", log.to_dict())
        return log

    def get_logs_for_entity(self, entity_type: str, entity_id: str) -> list[dict]:
        return self.mongo.find("audit_logs", entity_type=entity_type, entity_id=str(entity_id))


# ─── Session Management ──────────────────────────────────────────

class SessionManager:
    """Redis-backed session management."""

    def __init__(self, cache: InMemoryRedis):
        self.cache = cache
        self.session_ttl = 86400  # 24 hours

    def create_session(self, user_id: int, data: dict) -> str:
        import uuid
        session_id = str(uuid.uuid4())
        session_data = {"user_id": user_id, **data}
        self.cache.set(f"session:{session_id}", json.dumps(session_data),
                       ttl=self.session_ttl)
        return session_id

    def get_session(self, session_id: str) -> Optional[dict]:
        data = self.cache.get(f"session:{session_id}")
        return json.loads(data) if data else None

    def destroy_session(self, session_id: str) -> bool:
        return self.cache.delete(f"session:{session_id}") > 0

    def refresh_session(self, session_id: str) -> bool:
        return self.cache.expire(f"session:{session_id}", self.session_ttl)

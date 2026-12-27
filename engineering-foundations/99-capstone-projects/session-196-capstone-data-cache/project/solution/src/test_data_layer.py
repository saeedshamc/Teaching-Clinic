import sys, os, json; sys.path.insert(0, os.path.dirname(__file__))
import pytest
from data_layer import *

@pytest.fixture
def stores():
    pg = InMemoryPostgres()
    mongo = InMemoryMongoDB()
    redis = InMemoryRedis()
    return pg, mongo, redis

@pytest.fixture
def cache_aside(stores):
    pg, _, redis = stores
    return CacheAside(redis, pg)

@pytest.fixture
def patient_repo(stores, cache_aside):
    pg, _, _ = stores
    return PatientRepository(pg, cache_aside)

def test_patient_validation():
    p = Patient(name="", email="bad", phone="123")
    errors = p.validate()
    assert len(errors) >= 2
    
    p2 = Patient(name="Ali", email="ali@test.com", phone="09123456789")
    assert p2.validate() == []

def test_patient_crud(patient_repo):
    p = Patient(name="Sara", email="sara@test.com", phone="09120000000")
    created = patient_repo.create(p)
    assert created.id is not None
    
    fetched = patient_repo.get(created.id)
    assert fetched.name == "Sara"
    
    updated = patient_repo.update(created.id, {"name": "Sara J."})
    assert updated.name == "Sara J."
    
    assert patient_repo.delete(created.id) is True
    assert patient_repo.get(created.id) is None

def test_cache_aside_hit_miss(stores, cache_aside):
    pg, _, redis = stores
    pg.insert("patients", {"name": "Test", "email": "t@t.com", "phone": "09120000000", "date_of_birth": ""})
    
    # First call = miss
    p1 = cache_aside.get_patient(1)
    assert p1 is not None
    assert cache_aside.misses == 1
    assert cache_aside.hits == 0
    
    # Second call = hit
    p2 = cache_aside.get_patient(1)
    assert p2.name == "Test"
    assert cache_aside.hits == 1
    
    stats = cache_aside.get_stats()
    assert stats["hit_rate"] == 0.5

def test_cache_invalidation(patient_repo, cache_aside):
    p = Patient(name="Ali", email="a@t.com", phone="09120000000")
    created = patient_repo.create(p)
    
    # Populate cache
    patient_repo.get(created.id)
    assert cache_aside.hits == 0 or cache_aside.misses > 0
    
    # Update invalidates cache
    patient_repo.update(created.id, {"name": "Ali Updated"})
    
    # Next get should be a miss (fresh data)
    misses_before = cache_aside.misses
    fetched = patient_repo.get(created.id)
    assert fetched.name == "Ali Updated"

def test_appointment_conflict(stores):
    pg, _, redis = stores
    repo = AppointmentRepository(pg, redis)
    
    a1 = Appointment(patient_id=1, doctor_id=1, date_time="2024-01-15T10:00:00")
    repo.create(a1)
    
    # Same doctor, same time = conflict
    a2 = Appointment(patient_id=2, doctor_id=1, date_time="2024-01-15T10:00:00")
    with pytest.raises(ValueError, match="already has an appointment"):
        repo.create(a2)
    
    # Different time = OK
    a3 = Appointment(patient_id=2, doctor_id=1, date_time="2024-01-15T11:00:00")
    created = repo.create(a3)
    assert created.id is not None

def test_appointment_cancel(stores):
    pg, _, redis = stores
    repo = AppointmentRepository(pg, redis)
    
    appt = Appointment(patient_id=1, doctor_id=1, date_time="2024-01-15T10:00:00")
    created = repo.create(appt)
    
    cancelled = repo.cancel(created.id)
    assert cancelled.status == AppointmentStatus.CANCELLED
    
    # Cancel again should not error
    again = repo.cancel(created.id)
    assert again.status == AppointmentStatus.CANCELLED

def test_appointments_by_date_cache(stores):
    pg, _, redis = stores
    repo = AppointmentRepository(pg, redis)
    
    repo.create(Appointment(patient_id=1, doctor_id=1, date_time="2024-01-15T10:00:00"))
    repo.create(Appointment(patient_id=2, doctor_id=2, date_time="2024-01-15T14:00:00"))
    repo.create(Appointment(patient_id=3, doctor_id=1, date_time="2024-01-16T10:00:00"))
    
    day1 = repo.get_appointments_for_date("2024-01-15")
    assert len(day1) == 2
    
    day2 = repo.get_appointments_for_date("2024-01-16")
    assert len(day2) == 1

def test_rate_limiter(stores):
    _, _, redis = stores
    limiter = RateLimiter(redis, limit=3, window=60)
    
    for i in range(3):
        allowed, remaining = limiter.check("user:1")
        assert allowed is True
    
    allowed, remaining = limiter.check("user:1")
    assert allowed is False
    assert remaining == 0
    
    # Different key works
    allowed, _ = limiter.check("user:2")
    assert allowed is True

def test_audit_logger(stores):
    _, mongo, _ = stores
    logger = AuditLogger(mongo)
    
    log = logger.log("user123", "patient_created", "patient", "42", "192.168.1.1")
    assert log.action == "patient_created"
    
    logs = logger.get_logs_for_entity("patient", "42")
    assert len(logs) == 1
    assert logs[0]["action"] == "patient_created"

def test_session_manager(stores):
    _, _, redis = stores
    sm = SessionManager(redis)
    
    sid = sm.create_session(42, {"role": "patient"})
    session = sm.get_session(sid)
    assert session["user_id"] == 42
    assert session["role"] == "patient"
    
    assert sm.refresh_session(sid) is True
    assert sm.destroy_session(sid) is True
    assert sm.get_session(sid) is None

def test_inmemory_redis_ttl(stores):
    _, _, redis = stores
    redis.set("key", "value", ttl=1)
    assert redis.get("key") == "value"
    
    import time
    time.sleep(1.1)
    assert redis.get("key") is None

def test_write_through(stores):
    pg, _, redis = stores
    wt = WriteThrough(redis, pg)
    pg.insert("patients", {"name": "Old", "email": "o@t.com", "phone": "09120000000", "date_of_birth": ""})
    
    result = wt.update_patient(1, {"name": "New"})
    assert result.name == "New"
    
    # Cache should have updated value
    cached = redis.get("cache:patient:1")
    assert cached is not None
    assert "New" in cached

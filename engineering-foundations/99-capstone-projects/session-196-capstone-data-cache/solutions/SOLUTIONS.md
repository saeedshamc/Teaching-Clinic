# راه‌حل تمرین‌ها — جلسهٔ ۱۹۶

## آسان

### ۱. DoctorRepository

```python
class DoctorRepository:
    def __init__(self, db, cache_aside):
        self.db = db
        self.cache_aside = cache_aside
    # Same pattern as PatientRepository but for "doctors" table
```

### ۲. hit_rate به صورت درصد

```python
def get_stats(self) -> dict:
    total = self.hits + self.misses
    return {
        "hits": self.hits, "misses": self.misses,
        "hit_rate": round(self.hits / total * 100, 2) if total else 0.0,
        "total_requests": total
    }
```

### ۳. check_batch

```python
def check_batch(self, keys: list[str]) -> dict[str, tuple[bool, int]]:
    return {k: self.check(k) for k in keys}
```

## متوسط

### ۴. Slot-based conflict detection

```python
from datetime import datetime, timedelta

def _to_slot(dt_str: str, slot_minutes: int = 30) -> str:
    dt = datetime.fromisoformat(dt_str)
    slot = dt.replace(minute=(dt.minute // slot_minutes) * slot_minutes, second=0)
    return slot.isoformat()

def create(self, appointment):
    slot = _to_slot(appointment.date_time)
    existing = self.db.find("appointments",
                            doctor_id=appointment.doctor_id,
                            date_time=slot)
    # Also check adjacent slots for overlap
```

### ۵. Bulk update

```python
def update_many(self, patient_ids: list[int], updates: dict) -> list[Patient]:
    results = []
    for pid in patient_ids:
        p = self.update(pid, updates)
        if p:
            results.append(p)
    return results
```

### ۶. Cache warming

```python
class CacheWarmer:
    def __init__(self, cache_aside, db):
        self.cache_aside = cache_aside
        self.db = db
    
    def warm_top_patients(self, limit: int = 100):
        # Get most accessed patients from MongoDB analytics
        # Pre-populate cache for each
        rows = self.db.tables["patients"][:limit]
        for row in rows:
            self.cache_aside.get_patient(row["id"])
```

## سخت

### ۷. Circuit Breaker

```python
class CircuitBreaker:
    def __init__(self, failure_threshold=5, recovery_timeout=60):
        self.failures = 0
        self.threshold = failure_threshold
        self.timeout = recovery_timeout
        self.last_failure = 0
        self.state = "closed"  # closed, open, half-open
    
    def call(self, func, *args, **kwargs):
        if self.state == "open":
            if time.time() - self.last_failure > self.timeout:
                self.state = "half-open"
            else:
                raise Exception("Circuit breaker is OPEN")
        try:
            result = func(*args, **kwargs)
            self.on_success()
            return result
        except Exception as e:
            self.on_failure()
            raise
```

### ۸. Sliding expiration

```python
def get_session(self, session_id: str) -> Optional[dict]:
    data = self.cache.get(f"session:{session_id}")
    if data:
        session = json.loads(data)
        # Extend TTL on every access
        self.cache.expire(f"session:{session_id}", self.session_ttl)
        return session
    return None
```

### ۹. Data Migration framework

```python
class Migration:
    def __init__(self, version: int, name: str):
        self.version = version
        self.name = name
    
    def up(self): pass
    def down(self): pass

class MigrationRunner:
    def __init__(self, db):
        self.db = db
        self.migrations = []
    
    def add(self, migration: Migration):
        self.migrations.append(migration)
    
    def migrate(self, target_version: int):
        applied = self.db.get("schema_migrations", 1)
        for m in sorted(self.migrations, key=lambda x: x.version):
            if m.version <= target_version and m.version > applied["version"]:
                m.up()
                self.db.update("schema_migrations", 1, {"version": m.version})
```

# جلسهٔ ۱۱۲ — Django REST Framework Implementation

## اهداف یادگیری
- DRF architecture: models → serializers → viewsets → routers
- ModelSerializer
- ViewSet + Router (automatic URL routing)
- Filtering, searching, ordering
- Pagination
- Custom actions
- Validation در serializers

## پیش‌نیازها
- Django آشنایی (پروژهٔ Django)، session-104 (OpenAPI)

## مدت پیشنهادی: ۹۰ دقیقه

## مبحث ۱ — DRF Structure

```
models.py      → Django models (DB schema)
serializers.py → Model ↔ JSON conversion + validation
views.py       → ViewSets (CRUD logic)
urls.py        → Router (auto URL patterns)
settings.py    → DRF config (pagination, filters)
```

## مبحث ۲ — Serializer

```python
class PatientSerializer(serializers.ModelSerializer):
    appointment_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Patient
        fields = ["id", "name", "age", "email", "status", "created_at", "appointment_count"]
        read_only_fields = ["id", "created_at"]

    def validate_age(self, value):
        if value < 0 or value > 150:
            raise serializers.ValidationError("Age must be 0-150")
        return value
```

## مبحث ۳ — ViewSet + Router

```python
class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ["status"]
    search_fields = ["name", "email"]

router = DefaultRouter()
router.register(r"patients", PatientViewSet)
# Auto-generates: GET/POST /patients/, GET/PUT/PATCH/DELETE /patients/{id}/
```

## مبحث ۴ — کد

`src/clinic/` — کامل Django app:
- `models.py` — Patient, Appointment
- `serializers.py` — PatientSerializer, AppointmentSerializer با validation
- `views.py` — PatientViewSet, AppointmentViewSet با filtering/search/ordering
- `urls.py` — DefaultRouter

`src/clinic_project/` — Django project:
- `settings.py` — DRF config با pagination
- `urls.py` — API routing

`src/test_drf.py` — ۸ tests: list, create, get, search, filter, validation, appointment_count, custom action.

## مبحث ۵ — Generated Endpoints

```
GET    /api/v1/patients/           → list (paginated, filterable, searchable)
POST   /api/v1/patients/           → create
GET    /api/v1/patients/{id}/      → retrieve
PUT    /api/v1/patients/{id}/      → update (full)
PATCH  /api/v1/patients/{id}/      → partial update
DELETE /api/v1/patients/{id}/      → delete
GET    /api/v1/patients/{id}/appointments/ → custom action
```

## کد
- DRF app + tests — ۸ پاس (real Django + SQLite)

## چه چیزهایی خراب می‌شود
| مشکل | علت | راه‌حل |
|---|---|---|
| N+1 queries | no select_related | `select_related()` / `prefetch_related()` |
| Serializer leaks fields | `fields = "__all__"` | explicit fields list |
| No validation | missing validate_* | field validators |
| Unbounded queryset | no pagination | PAGE_SIZE config |
| Wrong URL | router misconfiguration | check router.register |

## بهترین Practices
- [ ] explicit serializer fields
- [ ] `select_related` برای FK
- [ ] pagination always on
- [ ] filterset_fields whitelist
- [ ] custom actions با @action
- [ ] validation در serializer نه view
- [ ] OpenAPI schema generation (drf-spectacular)

## جمع‌بندی

DRF را با models, serializers, viewsets, routers پیاده کردید.

**جلسهٔ بعدی:** session-113 — Next.js Route Handlers

## لینک‌های مرتبط
- Django course (پروژه‌های REST API)
- session-104 — OpenAPI
- session-113 — Next.js comparison
- session-114 — API ecosystem

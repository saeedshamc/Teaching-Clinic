# جلسه ۱۱۰ — پروژه API

## اهداف یادگیری

- ترکیب Retrofit، OkHttp، kotlinx.serialization و offline-first در یک اپ کامل.
- Repository pattern با dual data sources.
- StateFlow برای reactive UI.
- LazyColumn برای لیست داده‌ها.
- Error handling و cache fallback.

## پیش‌نیازها

- جلسات ۱۰۴–۱۰۹ کامل شده باشند.

## زمان پیشنهادی

۶۰ دقیقه.

---

## پروژه — Clinic Patients App

یک اپ بسازید که:

1. لیست بیماران را از `jsonplaceholder.typicode.com/users` بگیرد.
2. داده‌ها را در local store ذخیره کند (offline-first).
3. امکان refresh و delete داشته باشد.
4. Error handling و cache fallback داشته باشد.
5. UI را با StateFlow و LazyColumn نمایش دهد.

### معماری

```
UI (Compose)
    ↓
ViewModel (StateFlow)
    ↓
Repository
    ├── LocalPatientStore (offline)
    └── PatientApi (Retrofit)
```

### Deliverables

- `PatientApi` interface با `@GET`/`@POST`/`@DELETE`
- `@Serializable` models
- `LocalPatientStore` برای caching
- `PatientRepository` با offline-first
- `PatientsViewModel` با `StateFlow`
- `PatientsScreen` با `LazyColumn` و `PatientCard`
- Error handling با `Result` type

### ارزیابی

- آیا اپ بدون internet هم کار می‌کند؟
- آیا error messages مناسب است؟
- آیا UI reactive است؟
- آیا کد clean و readable است؟

---

## جمع‌بندی

این پروژه تمام مفاهیم ماژول networking را ترکیب می‌کند. شما یک اپ کامل با offline-first، error handling و reactive UI ساختید.

**جلسهٔ بعد:** `16-local-data/session-111-room-basics/` — Room مبانی

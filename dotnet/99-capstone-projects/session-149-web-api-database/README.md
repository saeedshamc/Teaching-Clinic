# جلسهٔ ۱۴۹ — پروژهٔ نهایی: وب API با دیتابیس (Capstone)

## اهداف پروژه
یک REST API کامل برای مدیریت بیماران با:
- ASP.NET Core Minimal APIs
- Entity Framework Core + SQLite
- CRUD کامل (GET/POST/PUT/DELETE)
- Swagger/OpenAPI در Development
- Health check
- Validation ساده

## پیش‌نیازها
- session-145 (publish/deploy) برای production context
- EF Core basics از فازهای قبلی

## ساختار پروژه
```
src/
├── ClinicApi149.csproj          # EFCore.Sqlite + Swashbuckle
├── Program.cs                   # endpoints + DI + seed data
├── appsettings.json             # connection string
├── Models/Patient.cs
└── Data/ClinicDbContext.cs
```

## نکات پیاده‌سازی
- `EnsureCreated()` برای ساخت خودکار دیتابیس در اولین run — در production از Migrations استفاده کنید
- Seed data فقط اگر جدول خالی باشد
- Validation در `MapPost`: نام خالی یا سن ≤ ۰ → `BadRequest`
- `FindAsync` برای single-entity lookup (tracked entity → update/delete آسان)
- Swagger فقط در Development — در Production expose نمی‌شود

## Endpoints
| Method | Route | توضیح |
|---|---|---|
| GET | `/api/patients` | لیست همه |
| GET | `/api/patients/{id}` | یک بیمار |
| POST | `/api/patients` | افزودن |
| PUT | `/api/patients/{id}` | ویرایش |
| DELETE | `/api/patients/{id}` | حذف |
| GET | `/health` | health check |

## Build و Run
```bash
dotnet build
dotnet run
# Swagger: http://localhost:5000/swagger (Development)
# API: http://localhost:5000/api/patients
```

## Verify
- `dotnet build` → ۰ Error
- `dotnet run` + `curl /health` → `{"status":"healthy"}`
- `curl /api/patients` → JSON با ۲ بیمار seed شده
- `clinic.db` فایل SQLite در همان پوشه ساخته می‌شود

## گسترش‌های پیشنهادی
- EF Core Migrations به‌جای EnsureCreated
- Pagination و filtering روی GET
- Authentication/Authorization
- Repository pattern برای جداسازی data access
- Integration با session-148 (desktop app به‌عنوان client)

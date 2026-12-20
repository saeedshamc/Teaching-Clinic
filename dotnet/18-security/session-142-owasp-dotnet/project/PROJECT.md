# پروژه: OWASP Checklist App

یک ASP.NET Core API بسازید که:
- همهٔ OWASP mitigations از README را پیاده کند
- `/api/patients` با CRUD + validation
- `/api/admin/*` فقط برای Admin role
- password hashing برای register
- exception handler که stack trace ندهد

## معیار موفقیت
- `dotnet build` موفق
- `dotnet list package --vulnerable` clean
- README جدول OWASP → implementation داشته باشد

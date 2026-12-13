# پاسخ تمرین‌های جلسه ۱۳۱

1. Architecture with domain at center — dependencies flow inward
2. Domain, Application, Infrastructure, Presentation
3. Outer layers depend on inner — never reverse
4. `Patient` class with properties and `IsValid()` method
5. `PatientService` with `IPatientRepository` and `IEmailService` interfaces
6. `SqlPatientRepository : IPatientRepository` with EF Core DbContext

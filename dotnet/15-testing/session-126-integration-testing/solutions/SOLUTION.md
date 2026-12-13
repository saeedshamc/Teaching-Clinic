# پاسخ تمرین‌های جلسه ۱۲۶

1. Test multiple components together — full request pipeline
2. Boots the real ASP.NET Core app in-memory for testing
3. Shares factory instance across all tests in a class — faster
4. `await _client.GetAsync("/api/patients")` + assert response
5. `ConfigureWebHost` → `services.AddDbContext(...UseInMemoryDatabase(...))`
6. Override `IAuthService` or use test authentication handler

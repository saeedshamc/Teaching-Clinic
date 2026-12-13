# پاسخ تمرین‌های جلسه ۶۹

1. Abstraction over data access — business logic از EF جدا
2. `IRepository<T>` با GetById/GetAll/Add/Update/Delete
3. Coordinate multiple repositories در یک transaction
4. `UserRepository.GetWithOrdersAsync` با Include
5. `services.AddScoped<IRepository<User>, Repository<User>>()`
6. برای simple CRUD — نه؛ برای complex domain یا testing — بله

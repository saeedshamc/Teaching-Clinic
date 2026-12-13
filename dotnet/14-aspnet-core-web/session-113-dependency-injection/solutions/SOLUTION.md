# پاسخ تمرین‌های جلسه ۱۱۳

1. Singleton = one instance؛ Scoped = per request؛ Transient = per resolution
2. Inject dependencies via constructor به جای `new`
3. Type-safe configuration binding از appsettings.json
4. `builder.Services.AddSingleton<IService>(sp => new Service(...))`
5. `IOptions<AppSettings>` + `Configure<AppSettings>(section)`
6. Singleton = same ID every request؛ Scoped = same within request, different across؛ Transient = different every time

# پاسخ تمرین‌های جلسه ۱۱۱

1. Backward compatibility — کلاینت‌های قدیمی کار کنند
2. URL (`/api/v1/`), Header (`api-version`), Query (`?version=`)
3. NuGet package برای API versioning در ASP.NET Core
4. `[ApiVersion(1.0)]` + `[MapToApiVersion(1.0)]` on actions
5. `ApiVersionReader.Combine(new UrlSegmentApiVersionReader(), new HeaderApiVersionReader("X-API-Version"))`
6. `[ApiVersion(1.0, Deprecated = true)]` + sunset headers

# پاسخ تمرین‌های جلسه ۱۱۲

1. زنجیره‌ای از middlewareها که request را پردازش می‌کنند
2. `delegate Task RequestDelegate(HttpContext context)` — signature middleware
3. outermost اول request را می‌بیند و آخرین response را
4. `RequestLoggingMiddleware` با `Stopwatch` و `ILogger`
5. `try/catch` دور `await _next(context)`
6. `Guid.NewGuid()` → `context.Items["CorrelationId"]` → response header

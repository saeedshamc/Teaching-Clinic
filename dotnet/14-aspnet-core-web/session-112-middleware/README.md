# جلسه ۱۱۲ — Middleware

## اهداف یادگیری
- Middleware pipeline چیست
- ترتیب اجرای middlewareها
- ساخت custom middleware
- Request/Response manipulation
- Exception handling middleware
- Convention-based و inline middleware

## پیش‌نیازها
- جلسهٔ ۱۱۱

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Middleware Pipeline

هر request از یک زنجیرهٔ middleware عبور می‌کند — هر کدام می‌تواند:
- قبل از request کاری انجام دهد
- `await next()` صدا بزند (رفتن به middleware بعدی)
- بعد از response کاری انجام دهد

```csharp
app.UseMiddleware<A>();  // outermost — first to see request
app.UseMiddleware<B>();
app.UseEndpoints(...);   // innermost — endpoint
```

## ۲. ساخت Custom Middleware

```csharp
public class RequestLoggingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<RequestLoggingMiddleware> _logger;

    public RequestLoggingMiddleware(RequestDelegate next,
        ILogger<RequestLoggingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        // BEFORE: request logic
        var start = DateTime.UtcNow;

        await _next(context);  // call next middleware

        // AFTER: response logic
        var elapsed = DateTime.UtcNow - start;
        _logger.LogInformation("{Path} took {Ms}ms", context.Request.Path, elapsed.TotalMilliseconds);
    }
}
```

ثبت:
```csharp
app.UseMiddleware<RequestLoggingMiddleware>();
```

## ۳. ترتیب Pipeline

ترتیب مهم است — middlewareهای outermost اول اجرا می‌شوند:

```csharp
app.UseMiddleware<ExceptionHandlingMiddleware>();  // باید اول باشد
app.UseMiddleware<RequestLoggingMiddleware>();
app.UseMiddleware<CorrelationIdMiddleware>();
app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseAuthorization();
app.MapControllers();
```

## ۴. Inline Middleware

```csharp
app.Use(async (context, next) =>
{
    var sw = Stopwatch.StartNew();
    await next();
    sw.Stop();
    context.Response.Headers["X-Elapsed"] = sw.ElapsedMilliseconds.ToString();
});
```

## ۵. Branching Middleware

```csharp
app.UseWhen(
    context => context.Request.Path.StartsWithSegments("/api"),
    branch => branch.UseMiddleware<ApiMiddleware>());

app.UseEndpoints(endpoints =>
{
    endpoints.Map("/api", api => api.UseMiddleware<ApiMiddleware>());
});
```

## ۶. Exception Handling Middleware

```csharp
public class ExceptionHandlingMiddleware
{
    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            // Log and return error response
            context.Response.StatusCode = 500;
            await context.Response.WriteAsJsonAsync(new { error = "Something went wrong" });
        }
    }
}
```

## ۷. Built-in Middleware

| Middleware | Purpose |
|---|---|
| `UseRouting()` | Route matching |
| `UseAuthorization()` | Auth checks |
| `UseAuthentication()` | Auth middleware |
| `UseStaticFiles()` | Serve static files |
| `UseHttpsRedirection()` | HTTP→HTTPS |
| `UseCors()` | CORS policy |
| `UseResponseCompression()` | Gzip/Brotli |

## ۸. Best Practices

- Exception handling middleware را اول بگذارید
- Logging middleware بعد از exception handling
- Correlation ID برای tracing
- از `InvokeAsync` برای async middleware
- از `Invoke` برای sync middleware

## ۹. پروژهٔ این جلسه

- Request logging middleware
- Correlation ID middleware
- Exception handling middleware
- Pipeline ordering

## جمع‌بندی
- Middleware = request pipeline
- `RequestDelegate` + `InvokeAsync`
- ترتیب = outermost first
- Exception handling باید اول باشد
- جلسهٔ بعد: Dependency Injection

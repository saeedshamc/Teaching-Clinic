# راه‌حل تمرین‌های جلسهٔ ۱۴۰

## آسان
```csharp
context.Response.Headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self'";
app.MapGet("/health", () => Results.Ok(new { status = "ok" })).AllowAnonymous();
```

## متوسط
```csharp
options.AddPolicy("SubdomainPolicy", policy => policy
    .SetIsOriginAllowed(origin =>
        Uri.TryCreate(origin, UriKind.Absolute, out var uri) &&
        uri.Host.EndsWith(".clinic.example.com"))
    .AllowCredentials());
```

## سخت
`X-XSS-Protection: 1; mode=block` — deprecated چون مرورگرهای مدرن CSP را ترجیح می‌دهند و header قدیمی می‌تواند XSS را بدتر کند.
Middleware برای block: `context.Request.Path.Value?.Contains("..")` یا `Request.Headers.UserAgent.Count == 0` → 400.

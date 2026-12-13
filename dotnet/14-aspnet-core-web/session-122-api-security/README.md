# جلسه ۱۲۲ — API Security

## اهداف یادگیری
- API security best practices
- Security headers
- API key authentication
- Rate limiting
- Token blacklist/revocation
- Input validation
- CORS configuration

## پیش‌نیازها
- جلسهٔ ۱۲۱

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. API Security Checklist

- HTTPS only
- Authentication & Authorization
- Input validation
- Rate limiting
- Security headers
- API keys for service-to-service
- Token revocation
- Logging and monitoring

## ۲. Security Headers

```csharp
public class SecurityHeadersMiddleware
{
    public async Task InvokeAsync(HttpContext context)
    {
        context.Response.Headers["X-Content-Type-Options"] = "nosniff";
        context.Response.Headers["X-Frame-Options"] = "DENY";
        context.Response.Headers["X-XSS-Protection"] = "1; mode=block";
        context.Response.Headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
        context.Response.Headers["Content-Security-Policy"] = "default-src 'self'";
        context.Response.Headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
        context.Response.Headers.Remove("Server");
        context.Response.Headers.Remove("X-Powered-By");

        await _next(context);
    }
}
```

## ۳. API Key Authentication

```csharp
public interface IApiKeyValidator
{
    bool IsValid(string? apiKey);
}

public class ApiKeyValidator : IApiKeyValidator
{
    private readonly HashSet<string> _validKeys = new() { "key1", "key2" };
    public bool IsValid(string? apiKey) => apiKey != null && _validKeys.Contains(apiKey);
}

// Usage
[HttpGet("data")]
public IActionResult GetData([FromHeader(Name = "X-API-Key")] string? apiKey)
{
    if (!_apiKeyValidator.IsValid(apiKey))
        return Unauthorized();
    return Ok(data);
}
```

## 4. Rate Limiting

```csharp
builder.Services.AddRateLimiter(options =>
{
    options.AddFixedWindowLimiter("api", opt =>
    {
        opt.PermitLimit = 100;
        opt.Window = TimeSpan.FromMinutes(1);
        opt.QueueLimit = 10;
    });
});

app.UseRateLimiter();

// Or per-endpoint
[EnableRateLimiting("api")]
[HttpGet]
public IActionResult GetAll() { }
```

## 5. Token Blacklist/Revocation

```csharp
public class TokenBlacklist
{
    private readonly ConcurrentDictionary<string, DateTime> _blacklist = new();

    public void Revoke(string token) => _blacklist[token] = DateTime.UtcNow.AddHours(24);

    public bool IsRevoked(string token)
    {
        if (_blacklist.TryGetValue(token, out var expiry))
        {
            if (DateTime.UtcNow > expiry) { _blacklist.TryRemove(token, out _); return false; }
            return true;
        }
        return false;
    }
}
```

## 6. CORS Configuration

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowSpecificOrigins", policy =>
        policy.WithOrigins("https://clinic.com", "https://app.clinic.com")
              .AllowAnyMethod()
              .AllowAnyHeader());
});

app.UseCors("AllowSpecificOrigins");
```

## 7. Input Validation

```csharp
// Always validate input
[ApiController]  // Automatic 400 for invalid model state
public class PatientsController : ControllerBase { }

// Or manual
if (!ModelState.IsValid)
    return BadRequest(ModelState);
```

## 8. Best Practices

- HTTPS only in production
- Never expose sensitive data in URLs
- Use API keys for service-to-service
- Implement rate limiting
- Add security headers
- Validate all input
- Log security events
- Rotate secrets regularly

## 9. پروژهٔ این جلسه

- Security headers middleware
- API key validation
- Rate limiting
- Token blacklist
- CORS configuration

## جمع‌بندی
- Security = defense in depth
- Headers + HTTPS + auth + validation
- Rate limiting for abuse prevention
- Token revocation for compromised tokens
- جلسهٔ بعد: Testing

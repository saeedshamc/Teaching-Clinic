# جلسه ۱۱۱ — Web API و Versioning

## اهداف یادگیری
- Web API design principles
- API versioning strategies
- Asp.Versioning package
- URL-based versioning
- Header-based versioning
- Backward compatibility

## پیش‌نیازها
- جلسهٔ ۱۱۰

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. چرا API Versioning؟

وقتی API تغییر می‌کند، versioning backward compatibility حفظ می‌کند:

- کلاینت‌های قدیمی کار کنند
- فیچرهای جدید بدون breaking changes
- تدریجی migrate کلاینت‌ها

## ۲. Versioning Strategies

| Strategy | Example | Pros | Cons |
|---|---|---|---|
| **URL** | `/api/v1/patients` | Clear, easy | URL changes |
| **Header** | `api-version: 1.0` | Clean URLs | Hidden |
| **Query** | `?version=1.0` | Simple | Ugly |

## ۳. Asp.Versioning Setup

```csharp
builder.Services.AddControllers()
    .AddApiExplorer(options =>
    {
        options.GroupNameFormat = "'v'VVV";
        options.SubstituteApiVersionInUrl = true;
    });

builder.Services.AddApiVersioning(options =>
{
    options.DefaultApiVersion = new ApiVersion(1, 0);
    options.AssumeDefaultVersionWhenUnspecified = true;
    options.ReportApiVersions = true;
})
.AddApiExplorer(options =>
{
    options.GroupNameFormat = "'v'VVV";
    options.SubstituteApiVersionInUrl = true;
});
```

## ۴. Controller with Versions

```csharp
[ApiController]
[Route("api/v{version:apiVersion}/[controller]")]
[ApiVersion(1.0)]
[ApiVersion(2.0)]
public class PatientsController : ControllerBase
{
    [HttpGet]
    [MapToApiVersion(1.0)]
    public IActionResult GetV1() => Ok(new { version = "1.0", patients = ... });

    [HttpGet]
    [MapToApiVersion(2.0)]
    public IActionResult GetV2() => Ok(new { version = "2.0", patients = ... });
}
```

## ۵. Header-Based Versioning

```csharp
builder.Services.AddApiVersioning(options =>
{
    options.ApiVersionReader = ApiVersionReader.Combine(
        new UrlSegmentApiVersionReader(),
        new HeaderApiVersionReader("X-API-Version"));
});
```

## 6. Version-neutral Endpoints

```csharp
[ApiVersionNeutral]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok(new { status = "healthy" });
}
```

## 7. Deprecated Versions

```csharp
[ApiVersion(1.0, Deprecated = true)]
[ApiVersion(2.0)]
public class PatientsController : ControllerBase { }
```

## 8. Best Practices

- Version in URL for clarity
- Default version for backward compatibility
- Deprecate old versions gradually
- Document version changes
- Never break existing clients

## 9. پروژهٔ این جلسه

- Versioned PatientsController
- v1 and v2 endpoints
- API versioning configuration
- Swagger integration

## جمع‌بندی
- API versioning = backward compatibility
- URL/header/query strategies
- Asp.Versioning package
- MapToApiVersion برای version-specific actions
- جلسهٔ بعد: Middleware

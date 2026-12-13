# جلسه ۱۰۷ — معرفی ASP.NET Core و Hosting

## اهداف یادگیری
- ASP.NET Core چیست
- WebApplication builder pattern
- Middleware pipeline
- Controllers vs Minimal APIs
- Swagger/OpenAPI
- Hosting models

## پیش‌نیازها
- C# fundamentals
- فاز ۵ (networking)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. ASP.NET Core چیست؟

Cross-platform web framework — successor of ASP.NET:

| Feature | .NET Framework ASP.NET | ASP.NET Core |
|---|---|---|
| Platform | Windows only | Cross-platform |
| Performance | Moderate | High (Kestrel) |
| DI | Limited | Built-in |
| Middleware | HTTP Modules | Pipeline |
| Hosting | IIS only | Kestrel, IIS, Docker |

## ۲. WebApplication Builder

```csharp
var builder = WebApplication.CreateBuilder(args);

// Services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Middleware pipeline
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();
app.MapGet("/", () => "Hello!");

app.Run();
```

## ۳. Request Pipeline

```
Request → Middleware1 → Middleware2 → Endpoint → Response
```

هر middleware می‌تواند:
- Request را قبل از endpoint پردازش کند
- Response را بعد از endpoint پردازش کند
- Request را terminate کند

## ۴. Controllers vs Minimal APIs

```csharp
// Controller
[ApiController]
[Route("api/[controller]")]
public class WeatherController : ControllerBase
{
    [HttpGet]
    public IEnumerable<Weather> Get() => ...;
}

// Minimal API
app.MapGet("/api/weather", () => Results.Ok(forecasts));
app.MapGet("/api/weather/{id}", (int id) => ...);
app.MapPost("/api/weather", (Weather w) => ...);
```

## ۵. Swagger/OpenAPI

```csharp
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
```

## ۶. Hosting Models

| Model | Description |
|---|---|
| Kestrel | Built-in cross-platform server |
| IIS | Windows hosting |
| Docker | Container |
| Azure | Cloud |

## ۷. appsettings.json

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "AllowedHosts": "*"
}
```

## ۸. Environment Variables

```csharp
// Development vs Production
if (app.Environment.IsDevelopment()) { /* dev only */ }

// Custom config
var connectionString = builder.Configuration.GetConnectionString("Default");
```

## ۹. Best Practices

- `WebApplication.CreateBuilder` برای setup
- Middleware order مهم است
- Controllers برای complex APIs
- Minimal APIs برای simple endpoints
- Swagger برای development
- Environment-specific config

## ۱۰. پروژهٔ این جلسه

- WebApplication با Controllers
- Swagger UI
- WeatherForecast API
- HTTPS redirect

## جمع‌بندی
- ASP.NET Core = modern web framework
- Builder pattern برای setup
- Middleware pipeline برای request processing
- Controllers یا Minimal APIs
- Swagger برای API docs
- جلسهٔ بعد: Minimal API

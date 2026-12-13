# جلسه ۱۲۱ — Health Checks و OpenAPI

## اهداف یادگیری
- Health checks در ASP.NET Core
- Liveness و readiness probes
- Custom health checks
- OpenAPI/Swagger documentation
- API versioning با Swagger
- Health check UI

## پیش‌نیازها
- جلسهٔ ۱۲۰

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Health Checks

```csharp
builder.Services.AddHealthChecks()
    .AddCheck("self", () => HealthCheckResult.Healthy())
    .AddCheck<DatabaseHealthCheck>("database")
    .AddCheck<ExternalApiHealthCheck>("external-api");

app.MapHealthChecks("/health");
```

## ۲. Liveness vs Readiness

| Probe | Purpose | When |
|---|---|---|
| **Liveness** | App is running | Restart if fails |
| **Readiness** | App can serve traffic | Remove from load balancer |

```csharp
// Liveness — just check if app is alive
app.MapHealthChecks("/health/live", new HealthCheckOptions
{
    Predicate = _ => false  // no checks
});

// Readiness — check dependencies
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready")
});

// Full health check
app.MapHealthChecks("/health", new HealthCheckOptions
{
    ResponseWriter = UIResponseWriter.WriteHealthCheckUIResponse
});
```

## ۳. Custom Health Check

```csharp
public class DatabaseHealthCheck : IHealthCheck
{
    private readonly AppDbContext _dbContext;
    public DatabaseHealthCheck(AppDbContext dbContext) => _dbContext = dbContext;

    public async Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context, CancellationToken cancellationToken = default)
    {
        try
        {
            var canConnect = await _dbContext.Database.CanConnectAsync(cancellationToken);
            return canConnect
                ? HealthCheckResult.Healthy("Database is accessible")
                : HealthCheckResult.Unhealthy("Database unreachable");
        }
        catch (Exception ex)
        {
            return HealthCheckResult.Unhealthy("Database check failed", ex);
        }
    }
}
```

## ۴. OpenAPI/Swagger

```csharp
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new() { Title = "Clinic API", Version = "v1" });
});

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Clinic API v1");
    });
}
```

## ۵. Swagger for Controllers

```csharp
// Auto-generated from controller attributes
[ApiController]
[Route("api/[controller]")]
public class PatientsController : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(List<Patient>), 200)]
    public IActionResult GetAll() => Ok(_patients);

    [HttpGet("{id}")]
    [ProducesResponseType(typeof(Patient), 200)]
    [ProducesResponseType(404)]
    public IActionResult GetById(int id) { ... }
}
```

## ۶. API Versioning with Swagger

```csharp
builder.Services.AddApiVersioning(options =>
{
    options.DefaultApiVersion = new ApiVersion(1, 0);
    options.AssumeDefaultVersionWhenUnspecified = true;
});

builder.Services.AddVersionedApiExplorer(options =>
{
    options.GroupNameFormat = "'v'VVV";
    options.SubstituteApiVersionInUrl = true;
});
```

## ۷. Health Check UI

```csharp
builder.Services.AddHealthChecksUI(options =>
{
    options.SetEvaluationTimeInSeconds(10);
    options.MaximumHistoryEntriesPerEndpoint(5);
    options.AddHealthCheckEndpoint("/health", "API Health");
});

app.UseHealthChecksUI(options =>
{
    options.UIPath = "/health-ui";
});
```

## ۸. Best Practices

- Health checks for all dependencies
- Separate liveness/readiness probes
- Swagger in development only
- API versioning for breaking changes
- Health check UI for monitoring

## ۹. پروژهٔ این جلسه

- Health checks با custom checks
- Liveness/readiness endpoints
- Swagger/OpenAPI documentation
- Health check UI

## جمع‌بندی
- Health checks = app monitoring
- Liveness = is app running
- Readiness = can app serve traffic
- Swagger = API documentation
- جلسهٔ بعد: API Security

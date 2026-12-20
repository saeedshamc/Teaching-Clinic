# راه‌حل تمرین‌های جلسهٔ ۱۴۷

## آسان
```csharp
var source = new ActivitySource("Clinic.Business");
builder.Services.AddOpenTelemetry().WithTracing(t =>
    t.AddSource("Clinic.Business"));
```

## متوسط
```csharp
var duration = meter.CreateHistogram<double>("clinic.request.duration",
    unit: "ms");
app.Use(async (ctx, next) => {
    var sw = Stopwatch.StartNew();
    await next();
    duration.Record(sw.Elapsed.TotalMilliseconds);
});
```
```csharp
app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
app.MapHealthChecks("/health/ready");
```

## سخت
```yaml
# docker-compose
jaeger:
  image: jaegertracing/all-in-one:latest
  ports: ["16686:16686", "4317:4317"]
```
```csharp
.AddOtlpExporter(o => o.Endpoint = new Uri("http://localhost:4317"))
```

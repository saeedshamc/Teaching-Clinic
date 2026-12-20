# جلسهٔ ۱۴۷ — Monitoring و OpenTelemetry

## اهداف یادگیری
- Logs, Metrics, Traces — سه ستون observability
- OpenTelemetry در .NET (traces + metrics + logging)
- Custom metrics با `System.Diagnostics.Metrics`
- Health checks و readiness/liveness
- Export به console و OTLP collector

## پیش‌نیازها
- session-146 (Azure monitoring context)
- `System.Diagnostics` familiarity

## مدت پیشنهادی: ۷۵ دقیقه

## مبحث ۱ — سه ستون Observability

| Signal | چیست | ابزار |
|---|---|---|
| Logs | discrete events | Serilog, ILogger |
| Metrics | numeric aggregates | Meter, counters, histograms |
| Traces | request lifecycle | ActivitySource, spans |

## مبحث ۲ — OpenTelemetry Setup

```csharp
builder.Services.AddOpenTelemetry()
    .ConfigureResource(r => r.AddService("clinic-api"))
    .WithTracing(t => t
        .AddAspNetCoreInstrumentation()   // HTTP requests
        .AddHttpClientInstrumentation()  // outgoing calls
        .AddConsoleExporter())           // dev: print to console
    .WithMetrics(m => m
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddRuntimeInstrumentation()     // GC, thread pool
        .AddMeter("ClinicMetrics")       // custom meter
        .AddConsoleExporter())
    .WithLogging();
```

**نکته:** در این مثال از `OpenTelemetry.Exporter.Console` استفاده شده — بدون نیاز به collector. در production با `OpenTelemetry.Exporter.OpenTelemetryProtocol` به OTLP endpoint (Jaeger, Prometheus, Azure Monitor) می‌فرستید.

## مبحث ۳ — Custom Metrics

```csharp
var meter = new Meter("ClinicMetrics");
var counter = meter.CreateCounter<int>("clinic.patients.created");
var histogram = meter.CreateHistogram<double>("clinic.request.duration");

counter.Add(1, new KeyValuePair<string,object>("type","new"));
histogram.Record(sw.Elapsed.TotalMilliseconds);
```

`AddMeter("ClinicMetrics")` باید در config باشد تا exporter آن‌ها را ببیند.

## مبحث ۴ — Custom Traces

```csharp
using var activity = ActivitySource.StartActivity("ProcessPatient");
activity?.SetTag("patient.id", id);
```

یا `Activity.Current` که ASP.NET Core instrumentation خودکار ساخته:

```csharp
app.MapGet("/patients/{id}", (int id) =>
{
    Activity.Current?.SetTag("patient.id", id);
    // ...
});
```

## مبحث ۵ — Health Checks

```csharp
builder.Services.AddHealthChecks()
    .AddDbContextCheck<ClinicDbContext>()
    .AddUrlGroup(new Uri("https://api.example.com"), "external-api");

app.MapHealthChecks("/health");
```

برای Kubernetes: `/health/live` (liveness) و `/health/ready` (readiness).

## مبحث ۶ — Production Exporter

برای OTLP (مثلاً Jaeger):

```csharp
.AddOtlpExporter(o => o.Endpoint = new Uri("http://localhost:4317"))
```

نیازمند package `OpenTelemetry.Exporter.OpenTelemetryProtocol`.

## اشتباهات رایج
- فراموش کردن `AddMeter("...")` برای custom metrics → exporter نمی‌بیند
- `Activity.Current` null بودن در background thread
- Console exporter در production (log noise زیاد)
- عدم pin کردن instrumented library versionها

## جمع‌بندی

`src/` یک API با OpenTelemetry traces/metrics/logging و custom counter است — `dotnet build` موفق (۲ warning مربوط به NU1903 برای versionهای قدیمی — قابل ignore).

**جلسهٔ بعدی:** session-148 — Capstone: Desktop App (WinForms/WPF)

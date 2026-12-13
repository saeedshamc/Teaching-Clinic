# جلسه ۱۳۷ — Profiling و Diagnostics

## اهداف یادگیری
- .NET diagnostics tools
- dotnet-counters, dotnet-trace, dotnet-dump
- ActivitySource و OpenTelemetry
- System.Diagnostics.Metrics
- EventSource و DiagnosticListener
- Performance monitoring

## پیش‌نیازها
- جلسهٔ ۱۳۶

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. dotnet CLI Tools

```bash
# Install tools
dotnet tool install --global dotnet-counters
dotnet tool install --global dotnet-trace
dotnet tool install --global dotnet-dump
dotnet tool install --global dotnet-gcdump
dotnet tool install --global dotnet-counters

# Monitor runtime metrics
dotnet-counters monitor --process-id <PID>

# Collect trace
dotnet-trace collect --process-id <PID>

# Collect memory dump
dotnet-dump collect --process-id <PID>

# GC dump
dotnet-gcdump collect --process-id <PID>
```

## ۲. ActivitySource — Distributed Tracing

```csharp
using var activitySource = new ActivitySource("MyApp", "1.0");

using var activity = activitySource.StartActivity("ProcessOrder");
activity?.SetTag("order.id", 123);
activity?.SetTag("customer.id", "cust-456");

// Activity automatically captures duration, parent-child relationships
```

**Use with OpenTelemetry** for distributed tracing across services.

## 3. System.Diagnostics.Metrics

```csharp
using var meter = new Meter("MyApp.Metrics", "1.0");

var requestCounter = meter.CreateCounter<long>("requests_total");
var requestDuration = meter.CreateHistogram<double>("request_duration_seconds");

// Record metrics
requestCounter.Add(1, new KeyValuePair<string, object?>("endpoint", "/api/orders"));
requestDuration.Record(0.15, new KeyValuePair<string, object?>("endpoint", "/api/orders"));
```

**Export to:** Prometheus, Application Insights, OpenTelemetry.

## 4. EventSource — Custom Events

```csharp
[EventSource(Name = "MyApp-Events")]
public class MyEvents : EventSource
{
    public static readonly MyEvents Log = new();

    [Event(1, Level = EventLevel.Informational)]
    public void UserAction(string action, string userId)
    {
        WriteEvent(1, action, userId);
    }
}

// Listen to events
public class MyListener : EventListener
{
    protected override void OnEventWritten(EventWrittenEventArgs eventData)
    {
        Console.WriteLine($"{eventData.EventName}: {string.Join(", ", eventData.Payload)}");
    }
}
```

## 5. DiagnosticListener

```csharp
using var listener = new DiagnosticListener("MyApp");

// Write diagnostic events
listener.Write("RequestStart", new { Url = "/api/data", Method = "GET" });
listener.Write("RequestEnd", new { StatusCode = 200, Duration = 50 });
```

**Use for:** Application Insights, custom diagnostics.

## 6. Stopwatch — Basic Timing

```csharp
var sw = Stopwatch.StartNew();
// ... code to measure
sw.Stop();
Console.WriteLine($"Elapsed: {sw.ElapsedMilliseconds}ms");
Console.WriteLine($"Elapsed: {sw.Elapsed.TotalSeconds}s");
Console.WriteLine($"Ticks: {sw.ElapsedTicks}");
```

## 7. Performance Tips

```csharp
// Avoid in hot paths
// BAD: string concatenation in loop
var result = "";
for (int i = 0; i < 1000; i++) result += i.ToString();

// GOOD: StringBuilder
var sb = new StringBuilder();
for (int i = 0; i < 1000; i++) sb.Append(i);
var result = sb.ToString();

// BAD: LINQ in tight loop
var sum = list.Where(x => x > 0).Select(x => x * 2).Sum();

// GOOD: Manual loop
var sum = 0;
foreach (var x in list) if (x > 0) sum += x * 2;
```

## 8. Profiling Workflow

```
1. Identify bottleneck (dotnet-counters, dotnet-trace)
2. Collect trace/dump
3. Analyze with tools (PerfView, Visual Studio)
4. Fix and re-measure
5. Repeat
```

## 9. پروژهٔ این جلسه

- Stopwatch timing
- ActivitySource tracing
- Metrics recording
- EventSource events
- DiagnosticListener
- External tools overview

## جمع‌بندی
- dotnet tools = built-in diagnostics
- ActivitySource = distributed tracing
- Metrics = counters/histograms
- EventSource = custom events
- Profile before optimizing
- جلسهٔ بعد: BenchmarkDotNet

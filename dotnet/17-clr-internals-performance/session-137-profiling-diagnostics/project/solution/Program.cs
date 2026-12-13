using System.Diagnostics.Tracing;
using System.Diagnostics;
using System.Diagnostics.Metrics;

Console.WriteLine("=== Profiling and Diagnostics Demo ===\n");

// 1. Stopwatch — basic timing
Console.WriteLine("1. Stopwatch:");
var sw = Stopwatch.StartNew();
await Task.Delay(100);
sw.Stop();
Console.WriteLine($"  Task.Delay(100) took: {sw.ElapsedMilliseconds}ms");

// 2. ActivitySource — distributed tracing
Console.WriteLine("\n2. ActivitySource (OpenTelemetry):");
using var activitySource = new ActivitySource("MyApp", "1.0");
using var activity = activitySource.StartActivity("ProcessOrder");
activity?.SetTag("order.id", 123);
await Task.Delay(50);
Console.WriteLine($"  Activity: {activity?.DisplayName}, Duration: {activity?.Duration.TotalMilliseconds}ms");

// 3. Meter — metrics
Console.WriteLine("\n3. System.Diagnostics.Metrics:");
using var meter = new Meter("MyApp.Metrics", "1.0");
var requestCounter = meter.CreateCounter<long>("requests_total", "{request}");
var requestDuration = meter.CreateHistogram<double>("request_duration_seconds", "s");

requestCounter.Add(1, new KeyValuePair<string, object?>("endpoint", "/api/orders"));
requestDuration.Record(0.15, new KeyValuePair<string, object?>("endpoint", "/api/orders"));
Console.WriteLine("  Metrics recorded");

// 4. EventSource — custom events
Console.WriteLine("\n4. EventSource:");
using var listener = new MyEventListener();
MyCustomEvents.Log.UserAction("login", "user123");
await Task.Delay(100);

// 5. DiagnosticListener — diagnostics
Console.WriteLine("\n5. DiagnosticListener:");
using var diagnosticListener = new DiagnosticListener("MyApp");
diagnosticListener.Write("RequestStart", new { Url = "/api/data", Method = "GET" });
diagnosticListener.Write("RequestEnd", new { StatusCode = 200, Duration = 50 });
Console.WriteLine("  Diagnostic events written");

// 6. dotnet-counters / dotnet-trace commands
Console.WriteLine("\n6. External Tools:");
Console.WriteLine("  dotnet-counters monitor — runtime metrics");
Console.WriteLine("  dotnet-trace collect — performance traces");
Console.WriteLine("  dotnet-dump collect — memory dumps");
Console.WriteLine("  dotnet-gcdump collect — GC dumps");

// Helper classes
[System.Diagnostics.Tracing.EventSource(Name = "MyApp-Events")]
public class MyCustomEvents : EventSource
{
    public static readonly MyCustomEvents Log = new();

    [System.Diagnostics.Tracing.Event(1, Level = System.Diagnostics.Tracing.EventLevel.Informational)]
    public void UserAction(string action, string userId)
    {
        WriteEvent(1, action, userId);
    }
}

public class MyEventListener : System.Diagnostics.Tracing.EventListener
{
    protected override void OnEventSourceCreated(EventSource eventSource)
    {
        if (eventSource.Name == "MyApp-Events")
            EnableEvents(eventSource, System.Diagnostics.Tracing.EventLevel.Informational);
    }

    protected override void OnEventWritten(EventWrittenEventArgs eventData)
    {
        Console.WriteLine($"  [Event] {eventData.EventName}: {string.Join(", ", eventData.Payload?.Select(p => p?.ToString()) ?? Array.Empty<string>())}");
    }
}

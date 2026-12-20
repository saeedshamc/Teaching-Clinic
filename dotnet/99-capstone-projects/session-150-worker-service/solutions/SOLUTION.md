# راه‌حل تمرین‌های Capstone — Worker Service

## آسان
```csharp
public class FileNotificationChannel : INotificationChannel
{
    public async Task SendAsync(string recipient, string message, CancellationToken ct)
    {
        await File.AppendAllTextAsync("notifications.log",
            $"{DateTime.Now:o} {recipient}: {message}\n", ct);
    }
}
```

## متوسط
```csharp
using var timer = new PeriodicTimer(TimeSpan.FromMinutes(5));
while (await timer.WaitForNextTickAsync(stoppingToken))
    await _queue.Writer.WriteAsync(new NotificationJob(...), stoppingToken);
```

## سخت
- از `Microsoft.Extensions.Diagnostics.HealthChecks` + Kestrel برای `/health`
- `Channel.CreateBounded` با `FullMode=Wait` برای backpressure
- Database table `NotificationJobs` با status column (Pending/Processing/Done/Failed)

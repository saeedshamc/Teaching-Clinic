# جلسه ۷۳ — Background Service و Worker Service

## اهداف یادگیری
- IHostedService / BackgroundService
- Worker Service template
- Periodic tasks و timers
- Hosted services در ASP.NET Core

## پیش‌نیازها
- جلسهٔ ۷۲

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. BackgroundService

```csharp
public class MyWorker : BackgroundService
{
    private readonly ILogger<MyWorker> _logger;

    public MyWorker(ILogger<MyWorker> logger) => _logger = logger;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            _logger.LogInformation("Worker running at: {time}", DateTimeOffset.Now);
            await Task.Delay(1000, stoppingToken);
        }
    }
}
```

## ۲. Registration

```csharp
// Program.cs
builder.Services.AddHostedService<MyWorker>();
```

## ۳. Periodic Tasks با Timer

```csharp
public class TimerWorker : BackgroundService
{
    private readonly Timer _timer;

    public TimerWorker()
    {
        _timer = new Timer(DoWork, null, TimeSpan.Zero, TimeSpan.FromSeconds(5));
    }

    private void DoWork(object? state)
    {
        Console.WriteLine($"Timer fired at {DateTime.Now}");
    }

    public override Task StopAsync(CancellationToken cancellationToken)
    {
        _timer.Dispose();
        return base.StopAsync(cancellationToken);
    }
}
```

## ۴. Worker Service Template

```bash
dotnet new worker -n MyWorker
```

```
MyWorker/
├── MyWorker.csproj
├── Program.cs
└── Worker.cs
```

## ۵. Hosted Services در ASP.NET Core

```csharp
// Program.cs — ASP.NET Core app
builder.Services.AddHostedService<BackgroundProcessor>();
```

Background services در web apps برای:
- Scheduled tasks (cron jobs)
- Queue processing
- Cleanup tasks
- Notifications

## ۶. Scoped Services در BackgroundService

```csharp
public class DbWorker : BackgroundService
{
    private readonly IServiceProvider _serviceProvider;

    public DbWorker(IServiceProvider serviceProvider) => _serviceProvider = serviceProvider;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            using var scope = _serviceProvider.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            // use db...
            await Task.Delay(60000, stoppingToken);
        }
    }
}
```

## ۷. IHostedService vs BackgroundService

- `IHostedService` — interface با `StartAsync`/`StopAsync`
- `BackgroundService` — base class با `ExecuteAsync` — بیشتر استفاده می‌شود

## ۸. Best Practices

- `CancellationToken` برای graceful shutdown
- `Task.Delay` با token — نه `Thread.Sleep`
- Scope برای DbContext در background services
- Logging برای monitoring
- Error handling — retry logic

## ۹. Use Cases

- Email sending queue
- Report generation
- Data synchronization
- Health checks
- Cleanup jobs

## جمع‌بندی
- BackgroundService برای long-running tasks
- Worker Service برای standalone background apps
- Hosted services در ASP.NET Core
- **فاز ۵ کامل شد** — Data Access و Networking

## فاز ۶ — Desktop (WinForms, WPF, WinUI 3)

# جلسهٔ ۱۵۰ — پروژهٔ نهایی: Worker Service (Capstone)

## اهداف پروژه
یک Background Worker Service کامل برای پردازش اعلان‌های کلینیک:
- `BackgroundService` با `Channel<T>` queue
- Dependency Injection و `IHostedService`
- Windows Service hosting (`AddWindowsService`)
- Graceful shutdown با `CancellationToken`
- Logging با `ILogger`

## پیش‌نیازها
- Background services concepts
- session-149 (API که jobها را enqueue می‌کند)

## ساختار پروژه
```
src/
├── ClinicWorker150.csproj       # Microsoft.NET.Sdk.Worker
├── Program.cs                   # Host + DI
├── Models/NotificationJob.cs    # record برای job
└── Services/
    ├── NotificationQueue.cs     # Channel<NotificationJob>
    ├── NotificationChannel.cs   # INotificationChannel + Console impl
    └── NotificationWorker.cs    # BackgroundService
```

## نکات پیاده‌سازی
- `Channel.CreateUnbounded` با `SingleReader=true` — کارآمد برای producer/consumer
- `ReadAllAsync(stoppingToken)` — خودکار graceful shutdown
- `INotificationChannel` abstraction — به‌راحتی به SMS/Email/Push عوض می‌شود
- `AddWindowsService` — همان binary می‌تواند Windows Service هم باشد
- Demo jobs در `ExecuteAsync` — در real app از API یا database می‌آیند

## اجرا
```bash
dotnet build
dotnet run
# خروجی: [HH:mm:ss] NOTIFY Patient1: Appointment reminder #1 ...
```

## Windows Service deployment
```powershell
dotnet publish -c Release -r win-x64 --self-contained
sc.exe create ClinicWorker bin\Release\net10.0\win-x64\publish\ClinicWorker150.exe
sc.exe start ClinicWorker
```

## Verify
- `dotnet build` → ۰ Error، ۰ Warning
- `dotnet run` → worker start و ۵ job پردازش شد، خروجی NOTIFY چاپ شد
- `timeout 12` بعد از پایان jobها process kill شد (بدون crash)

## گسترش‌های پیشنهادی
- Persistent queue با SQLite/RabbitMQ
- Retry با Polly برای failed notifications
- Health checks با `Microsoft.Extensions.Diagnostics.HealthChecks`
- اتصال به session-149 API برای enqueue واقعی

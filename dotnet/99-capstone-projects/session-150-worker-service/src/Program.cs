using ClinicWorker150.Services;

var builder = Host.CreateApplicationBuilder(args);

builder.Services.AddSingleton<NotificationQueue>();
builder.Services.AddSingleton<INotificationChannel, ConsoleNotificationChannel>();
builder.Services.AddHostedService<NotificationWorker>();

builder.Services.AddWindowsService(options =>
    options.ServiceName = "ClinicNotificationWorker");

var host = builder.Build();
host.Run();

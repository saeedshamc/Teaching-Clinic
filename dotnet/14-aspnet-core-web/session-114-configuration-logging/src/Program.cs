using ConfigLogging114.Services;

var builder = WebApplication.CreateBuilder(args);

// Configuration sources
builder.Configuration.AddJsonFile("appsettings.json", optional: false);
builder.Configuration.AddJsonFile($"appsettings.{builder.Environment.EnvironmentName}.json", optional: true);
builder.Configuration.AddEnvironmentVariables();
builder.Configuration.AddUserSecrets<Program>(optional: true);

// Logging
builder.Logging.ClearProviders();
builder.Logging.AddConsole();
builder.Logging.AddDebug();
builder.Logging.AddEventLog();

builder.Services.AddSingleton<IConfigService, ConfigService>();
builder.Services.AddSingleton<ILoggingService, LoggingService>();

var app = builder.Build();

app.MapGet("/config", (IConfigService svc) =>
    Results.Ok(new
    {
        svc.AppName,
        svc.ConnectionString,
        svc.MaxRetries,
        svc.FeatureFlags
    }));

app.MapGet("/test-logging", (ILoggingService svc) =>
{
    svc.LogAllLevels();
    return Results.Ok("Check console output");
});

app.Run();

# جلسه ۱۱۴ — Configuration و Logging

## اهداف یادگیری
- IConfiguration و configuration providers
- appsettings.json و environment-specific config
- User secrets و environment variables
- Logging با ILogger
- Log levels و structured logging
- Configuration binding

## پیش‌نیازها
- جلسهٔ ۱۱۳

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Configuration در ASP.NET Core

```csharp
// IConfiguration = key-value store
var appName = builder.Configuration["App:Name"];
var maxRetries = builder.Configuration.GetValue<int>("App:MaxRetries", 3);
var connStr = builder.Configuration.GetConnectionString("DefaultConnection");
```

## ۲. Configuration Sources

```csharp
builder.Configuration.AddJsonFile("appsettings.json");
builder.Configuration.AddJsonFile($"appsettings.{env}.json", optional: true);
builder.Configuration.AddEnvironmentVariables();
builder.Configuration.AddUserSecrets<Program>(optional: true);
builder.Configuration.AddCommandLine(args);
```

**Priority:** آخرین source highest priority دارد.

## ۳. appsettings.json

```json
{
  "App": {
    "Name": "ClinicManagement",
    "MaxRetries": 5
  },
  "ConnectionStrings": {
    "DefaultConnection": "Server=..."
  },
  "FeatureFlags": {
    "NewUI": "true"
  }
}
```

## ۴. Environment-Specific Config

`appsettings.Development.json` فقط در Development environment لود می‌شود:

```json
{
  "App": { "MaxRetries": 10 },
  "Logging": { "LogLevel": { "Default": "Debug" } }
}
```

## ۵. User Secrets (Development)

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "..."
```

Secrets در `secrets.json` ذخیره می‌شوند — در git commit نمی‌شوند.

## ۶. Environment Variables

```bash
# Windows
set App__Name=MyApp
set ConnectionStrings__DefaultConnection=Server=...

# Linux/macOS
export App__Name=MyApp
```

Double underscore `__` = section separator.

## ۷. Logging

```csharp
public class MyService
{
    private readonly ILogger<MyService> _logger;
    public MyService(ILogger<MyService> logger) => _logger = logger;

    public void DoWork()
    {
        _logger.LogInformation("Starting work");
        _logger.LogDebug("Debug details");
        _logger.LogWarning("Something unusual");
        _logger.LogError(ex, "Error occurred");
    }
}
```

## ۸. Log Levels

| Level | Use |
|---|---|
| Trace | Very detailed |
| Debug | Development info |
| Information | General info |
| Warning | Potential issues |
| Error | Errors |
| Critical | Critical failures |

## ۹. Structured Logging

```csharp
// Instead of string interpolation:
_logger.LogInformation($"User {userId} logged in");

// Use structured:
_logger.LogInformation("User {UserId} logged in", userId);
```

## ۱۰. Best Practices

- Configuration از appsettings.json
- Secrets در user secrets یا env vars
- Environment-specific config files
- Structured logging با named parameters
- Appropriate log levels

## ۱۱. پروژهٔ این جلسه

- Config service با IConfiguration
- Logging service با ILogger
- Environment-specific config
- Feature flags

## جمع‌بندی
- IConfiguration = key-value config store
- appsettings.json + environment files
- User secrets برای sensitive data
- ILogger برای structured logging
- جلسهٔ بعد: Model Validation

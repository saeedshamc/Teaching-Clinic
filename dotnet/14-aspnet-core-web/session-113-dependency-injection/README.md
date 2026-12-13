# جلسه ۱۱۳ — Dependency Injection در ASP.NET Core

## اهداف یادگیری
- DI container و service lifetimes
- Singleton, Scoped, Transient
- Factory registration
- Options pattern
- Constructor injection
- Service resolution در endpoints و controllers

## پیش‌نیازها
- جلسهٔ ۱۱۲

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Dependency Injection چیست؟

DI container سرویس‌ها را مدیریت می‌کند — به جای `new` کردن، سرویس‌ها را inject می‌کنید:

```csharp
// بدون DI
var service = new MyService();

// با DI
public class MyController(MyService service) { ... }
```

## ۲. Service Lifetimes

| Lifetime | توضیح | Use case |
|---|---|---|
| **Singleton** | یک instance برای کل app | Cache, config, logging |
| **Scoped** | یک instance per request | DbContext, per-request state |
| **Transient** | instance جدید هر بار | Lightweight services |

```csharp
builder.Services.AddSingleton<ISingletonService, SingletonService>();
builder.Services.AddScoped<IScopedService, ScopedService>();
builder.Services.AddTransient<ITransientService, TransientService>();
```

## ۳. Constructor Injection

```csharp
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    [HttpGet]
    public IActionResult GetAll() => Ok(_productService.GetAll());
}
```

## ۴. Factory Registration

```csharp
// با factory method
builder.Services.AddSingleton<IConfiguredService>(sp =>
{
    var config = sp.GetRequiredService<IConfiguration>();
    var name = config.GetValue<string>("Service:Name") ?? "Default";
    return new ConfiguredService(name);
});
```

## ۵. Options Pattern

```csharp
// appsettings.json
{
  "AppSettings": {
    "Name": "MyApp",
    "MaxItems": 100
  }
}

// Program.cs
builder.Services.Configure<AppSettings>(
    builder.Configuration.GetSection("AppSettings"));

// Service
public class SettingsService : ISettingsService
{
    private readonly AppSettings _settings;
    public SettingsService(IOptions<AppSettings> options)
        => _settings = options.Value;
}
```

## ۶. Service Resolution در Minimal APIs

```csharp
app.MapGet("/data", (MyService svc) => svc.GetData());

// یا از HttpContext
app.MapGet("/data", (HttpContext ctx) =>
{
    var svc = ctx.RequestServices.GetRequiredService<MyService>();
    return svc.GetData();
});
```

## ۷. Validation در Startup

```csharp
// Validate options on startup
builder.Services.AddOptions<AppSettings>()
    .Bind(builder.Configuration.GetSection("AppSettings"))
    .ValidateDataAnnotations()
    .ValidateOnStart();
```

## ۸. Best Practices

- Interface-based services برای testability
- Scoped برای DbContext و per-request state
- Singleton فقط برای stateless services
- Options pattern برای configuration
- Validate options at startup

## ۹. پروژهٔ این جلسه

- Service lifetimes demo
- Factory registration
- Options pattern
- Settings service

## جمع‌بندی
- DI container = service management
- Singleton/Scoped/Transient lifetimes
- Constructor injection
- Options pattern برای config
- جلسهٔ بعد: Configuration و Logging

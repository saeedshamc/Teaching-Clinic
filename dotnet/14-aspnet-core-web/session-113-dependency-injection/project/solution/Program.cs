using DiDemo.Services;

var builder = WebApplication.CreateBuilder(args);

// Service lifetimes
builder.Services.AddSingleton<ISingletonService, SingletonService>();
builder.Services.AddScoped<IScopedService, ScopedService>();
builder.Services.AddTransient<ITransientService, TransientService>();

// Factory registration
builder.Services.AddSingleton<IConfiguredService>(sp =>
    new ConfiguredService(builder.Configuration.GetValue<string>("Service:Name") ?? "Default"));

// Options pattern
builder.Services.Configure<AppSettings>(builder.Configuration.GetSection("AppSettings"));
builder.Services.AddSingleton<ISettingsService, SettingsService>();

var app = builder.Build();

// Resolve services in endpoints
app.MapGet("/lifetime", (ISingletonService s, IScopedService sc, ITransientService t) =>
    Results.Ok(new
    {
        singleton = s.GetId(),
        scoped = sc.GetId(),
        transient = t.GetId()
    }));

app.MapGet("/settings", (ISettingsService svc) =>
    Results.Ok(new { svc.Name, svc.MaxItems }));

app.Run();

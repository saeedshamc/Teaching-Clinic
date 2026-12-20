var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapGet("/", () => Results.Ok(new { app = "Clinic API", version = "1.0.0", env = app.Environment.EnvironmentName }));
app.MapGet("/health", () => Results.Ok(new { status = "healthy" }));
app.Run();

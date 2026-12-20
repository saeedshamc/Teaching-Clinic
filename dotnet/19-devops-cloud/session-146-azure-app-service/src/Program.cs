var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHealthChecks();
var app = builder.Build();
app.MapGet("/", () => "Azure App Service demo");
app.MapHealthChecks("/health");
app.Run();

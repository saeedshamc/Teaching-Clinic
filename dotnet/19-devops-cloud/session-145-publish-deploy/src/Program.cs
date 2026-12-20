var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();
app.MapGet("/", () => "Publish demo v1.0");
app.MapGet("/health", () => Results.Ok(new { status = "healthy" }));
app.Run();

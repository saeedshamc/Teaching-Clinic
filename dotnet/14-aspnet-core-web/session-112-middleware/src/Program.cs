using Middleware112.Middleware;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

// Pipeline order matters — outermost first
app.UseMiddleware<RequestLoggingMiddleware>();
app.UseMiddleware<CorrelationIdMiddleware>();
app.UseMiddleware<ExceptionHandlingMiddleware>();

// Built-in middleware
app.UseHttpsRedirection();
app.UseStaticFiles();

// Endpoint routing
app.MapGet("/", () => "Hello from middleware demo");
app.MapGet("/api/data", () => Results.Ok(new { value = 42 }));
static IResult ThrowError() => throw new InvalidOperationException("Boom!");
app.MapGet("/api/error", ThrowError);

app.Run();

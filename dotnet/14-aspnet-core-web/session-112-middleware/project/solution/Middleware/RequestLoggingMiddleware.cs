namespace MiddlewarePipelineProject.Middleware;

public class RequestLoggingMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<RequestLoggingMiddleware> _logger;

    public RequestLoggingMiddleware(RequestDelegate next, ILogger<RequestLoggingMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        var start = DateTime.UtcNow;
        var method = context.Request.Method;
        var path = context.Request.Path;

        await _next(context); // call next middleware

        var elapsed = DateTime.UtcNow - start;
        _logger.LogInformation("{Method} {Path} completed in {Elapsed}ms with status {StatusCode}",
            method, path, elapsed.TotalMilliseconds, context.Response.StatusCode);
    }
}

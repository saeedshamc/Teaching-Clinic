// Alternative: inline middleware via Use()
// app.Use(async (context, next) =>
// {
//     var sw = System.Diagnostics.Stopwatch.StartNew();
//     await next();
//     sw.Stop();
//     context.Response.Headers["X-Elapsed"] = sw.ElapsedMilliseconds.ToString();
// });
//
// Or convention-based middleware:
// public class MyMiddleware
// {
//     public MyMiddleware(RequestDelegate next) { _next = next; }
//     private readonly RequestDelegate _next;
//     public async Task InvokeAsync(HttpContext context) { await _next(context); }
// }
// app.UseMiddleware<MyMiddleware>();

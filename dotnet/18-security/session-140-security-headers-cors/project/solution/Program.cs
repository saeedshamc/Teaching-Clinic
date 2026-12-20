// Security headers + CORS in ASP.NET Core minimal API
var builder = WebApplication.CreateBuilder(args);

// CORS: only allow specific origins, not "*"
builder.Services.AddCors(options =>
{
    options.AddPolicy("ClinicPolicy", policy => policy
        .WithOrigins("https://clinic.example.com", "https://admin.clinic.example.com")
        .WithMethods("GET", "POST", "PUT", "DELETE")
        .WithHeaders("Authorization", "Content-Type")
        .AllowCredentials());
});

var app = builder.Build();

// Security headers middleware — add BEFORE endpoints
app.Use(async (context, next) =>
{
    context.Response.Headers["X-Content-Type-Options"] = "nosniff";
    context.Response.Headers["X-Frame-Options"] = "DENY";
    context.Response.Headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
    context.Response.Headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()";
    // HSTS only over HTTPS in production
    if (!app.Environment.IsDevelopment())
        context.Response.Headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
    await next();
});

app.UseCors("ClinicPolicy");

app.MapGet("/api/patients", () => Results.Ok(new[] { "Ali", "Maryam" }));
app.MapPost("/api/patients", (Patient p) => Results.Created($"/api/patients/{p.Id}", p));

app.Run();

public record Patient(int Id, string Name);

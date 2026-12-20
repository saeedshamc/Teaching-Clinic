// OWASP Top 10 mitigations demonstrated in a minimal API
using System.ComponentModel.DataAnnotations;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Use(async (ctx, next) =>
{
    ctx.Response.Headers["X-Content-Type-Options"] = "nosniff";
    ctx.Response.Headers["X-Frame-Options"] = "DENY";
    await next();
});

// A01 Broken Access Control — require auth on sensitive endpoints
app.MapGet("/api/admin/users", () => Results.Unauthorized());

// A03 Injection — validated input, never string-concatenate SQL
app.MapGet("/api/patients/search", (string? name) =>
{
    if (string.IsNullOrWhiteSpace(name) || name.Length > 100)
        return Results.BadRequest("Invalid search term");
    // In real code: EF Core parameterized query — never $"SELECT ... '{name}'"
    return Results.Ok(new[] { $"Patient matching '{name}' (parameterized query)" });
});

// A02 Cryptographic Failures — password hashing with PBKDF2
app.MapPost("/api/register", (RegisterRequest req) =>
{
    var results = new List<ValidationResult>();
    var validation = new ValidationContext(req);
    if (!Validator.TryValidateObject(req, validation, results, true))
        return Results.BadRequest(results.Select(r => r.ErrorMessage));

    var (hash, salt) = PasswordHasher.HashPassword(req.Password);
    // store hash+salt in DB — never the plain password
    return Results.Ok(new { message = "Registered", passwordHash = Convert.ToHexString(hash) });
});

app.Run();

public static class PasswordHasher
{
    public static (byte[] Hash, byte[] Salt) HashPassword(string password)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 100_000, HashAlgorithmName.SHA256, 32);
        return (hash, salt);
    }
}

public record RegisterRequest(
    [Required, StringLength(100)] string Username,
    [Required, MinLength(8), RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$", ErrorMessage = "Password needs lower+upper+digit")] string Password);


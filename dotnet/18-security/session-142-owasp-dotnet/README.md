# جلسهٔ ۱۴۲ — OWASP Top 10 برای .NET

## اهداف یادگیری
- مهم‌ترین آسیب‌پذیری‌های وب و mitigations در .NET
- Input validation با DataAnnotations
- Password hashing با PBKDF2
- Injection prevention با parameterized queries
- Security headers

## پیش‌نیازها
- جلسات ۱۴۰ و ۱۴۱ (Security Headers و Secrets)
- ASP.NET Core minimal API

## مدت پیشنهادی: ۷۵ دقیقه

## OWASP Top 10 → .NET Mitigation

| # | آسیب‌پذیری | Mitigation در .NET |
|---|---|---|
| A01 | Broken Access Control | `[Authorize]`، policies، `Forbid()` |
| A02 | Cryptographic Failures | PBKDF2/BCrypt برای password، HTTPS everywhere |
| A03 | Injection | EF Core parameterized queries، هرگز string concat SQL |
| A04 | Insecure Design | threat modeling، rate limiting |
| A05 | Security Misconfiguration | security headers، CORS محدود، debug off در prod |
| A06 | Vulnerable Components | `dotnet list package --vulnerable` |
| A07 | Auth Failures | Identity + MFA، password policy |
| A08 | Data Integrity | signed packages، integrity checks |
| A09 | Logging Failures | structured logging بدون PII |
| A10 | SSRF | URL validation، `HttpClient` با allowed hosts |

## مبحث ۱ — Input Validation (A03)

```csharp
public record RegisterRequest(
    [Required, StringLength(100)] string Username,
    [Required, MinLength(8), RegularExpression(@"^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$")] string Password);

var results = new List<ValidationResult>();
Validator.TryValidateObject(req, new ValidationContext(req), results, true);
```

هرگز SQL را با string بسازید:
```csharp
// ❌ خطرناک
$"SELECT * FROM patients WHERE name = '{name}'"
// ✅ امن — EF Core parameterized
context.Patients.Where(p => p.Name == name)
```

## مبحث ۲ — Password Hashing (A02)

```csharp
var salt = RandomNumberGenerator.GetBytes(16);
var hash = Rfc2898DeriveBytes.Pbkdf2(password, salt, 100_000, HashAlgorithmName.SHA256, 32);
```

- PBKDF2 با ۱۰۰k+ iterations
- salt تصادفی per password
- هرگز plain text یا MD5/SHA1 بدون salt

## مبحث ۳ — Authorization (A01)

```csharp
app.MapGet("/api/admin/users", () => Results.Ok(users))
   .RequireAuthorization("AdminPolicy");
```

یا در controller: `[Authorize(Roles = "Admin")]`

## مبحث ۴ — Security Headers (A05)

از session-140: `X-Content-Type-Options`, `X-Frame-Options`, `CSP`, `HSTS`.

## مبحث ۵ — Vulnerable Components (A06)

```bash
dotnet list package --vulnerable
```

در CI: fail اگر vulnerable package پیدا شد.

## اشتباهات رایج
- validation فقط در client — همیشه server-side هم
- password را با SHA256 بدون salt هش کنید
- `catch (Exception)` و return stack trace به client
- PII در logها

## جمع‌بندی

`src/Program.cs` سه mitigation اصلی را نشان می‌دهد: security headers، input validation، PBKDF2 password hashing. `dotnet build` موفق.

**جلسهٔ بعدی:** session-143 — Docker برای .NET

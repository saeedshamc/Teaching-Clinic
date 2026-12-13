# جلسه ۱۱۷ — JWT Bearer Authentication

## اهداف یادگیری
- JWT (JSON Web Token) چیست
- JWT structure: Header, Payload, Signature
- Generating JWT tokens
- JWT Bearer authentication در ASP.NET Core
- Claims و roles در JWT
- Protected endpoints با JWT

## پیش‌نیازها
- جلسهٔ ۱۱۶

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. JWT چیست؟

JSON Web Token = compact, self-contained token:

```
Header.Payload.Signature
```

- **Header**: algorithm (HS256, RS256)
- **Payload**: claims (user data, roles, expiry)
- **Signature**: verifies token integrity

## ۲. JWT Claims

```csharp
var claims = new List<Claim>
{
    new(ClaimTypes.NameIdentifier, userId),
    new(ClaimTypes.Email, email),
    new(ClaimTypes.Role, "Admin")
};
```

## ۳. Generating JWT

```csharp
var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey));
var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

var token = new JwtSecurityToken(
    issuer: "ClinicApi",
    audience: "ClinicClients",
    claims: claims,
    expires: DateTime.UtcNow.AddHours(2),
    signingCredentials: creds);

var jwt = new JwtSecurityTokenHandler().WriteToken(token);
```

## ۴. JWT Bearer Setup

```csharp
builder.Services.AddAuthentication("Bearer")
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = "ClinicApi",
            ValidAudience = "ClinicClients",
            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(secretKey))
        };
    });
```

## ۵. Login Endpoint

```csharp
[HttpPost("login")]
public IActionResult Login([FromBody] LoginRequest request)
{
    // Validate credentials
    var token = _jwtService.GenerateToken(userId, email, roles);
    return Ok(new { token, expiresIn = 7200 });
}
```

## ۶. Protected Endpoints

```csharp
// Controller-level
[Authorize]
public class PatientsController : ControllerBase { }

// Action-level
[Authorize(Roles = "Doctor,Admin")]
public IActionResult CreatePatient() { }

// Minimal API
app.MapGet("/protected", () => "Secret").RequireAuthorization();
app.MapGet("/admin", () => "Admin only").RequireAuthorization("Admin");
```

## ۷. Using JWT in Requests

```http
GET /api/patients HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

## ۸. JWT vs Cookie Authentication

| Feature | JWT | Cookie |
|---|---|---|
| Stateless | Yes | No |
| Mobile/API | Better | Limited |
| Revocation | Hard | Easy |
| Size | Larger | Smaller |
| Use case | APIs, SPAs | Web apps |

## ۹. Best Practices

- Use strong secret keys (32+ chars)
- Short expiry times
- HTTPS only
- Store tokens securely (not localStorage for sensitive apps)
- Refresh tokens for long sessions
- Validate issuer and audience

## ۱۰. پروژهٔ این جلسه

- JWT token generation
- JWT Bearer authentication
- Login endpoint
- Protected endpoints with roles

## جمع‌بندی
- JWT = self-contained token
- Header.Payload.Signature structure
- Claims for user data and roles
- Bearer authentication for APIs
- جلسهٔ بعد: Authorization Policies

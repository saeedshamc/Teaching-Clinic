# راه‌حل تمرین‌های جلسهٔ ۱۴۲

## آسان
```csharp
app.MapPost("/api/echo", (EchoRequest req) => Results.Ok(req.Text))
   .WithValidation();
public record EchoRequest([Required, StringLength(500)] string Text);
```
`dotnet list package --vulnerable --include-transitive`

## متوسط
```csharp
builder.Services.AddRateLimiter(o => o.AddFixedWindowLimiter("api", opt => {
    opt.PermitLimit = 10; opt.Window = TimeSpan.FromMinutes(1);
    opt.QueueLimit = 0;
}));
app.UseRateLimiter();
```
Exception handler: `app.UseExceptionHandler("/error")` یا custom `IExceptionHandler` که `Results.Problem()` برگرداند.

## سخت
```csharp
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters {
        ValidateIssuer = true, ValidateAudience = true,
        ValidIssuer = config["Jwt:Issuer"], ValidAudience = config["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(config["Jwt:SigningKey"]!))
    });
```

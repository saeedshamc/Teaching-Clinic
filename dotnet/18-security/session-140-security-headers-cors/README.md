# جلسهٔ ۱۴۰ — Security Headers و CORS در ASP.NET Core

## اهداف یادگیری
- هدرهای امنیتی HTTP و دلیل هر کدام
- Middleware سفارشی برای اضافه کردن header
- CORS policy درست (نه `AllowAnyOrigin` + credentials)
- ترتیب middleware در pipeline

## پیش‌نیازها
- ASP.NET Core minimal API (فاز ۱۴)
- HTTP basics

## مدت پیشنهادی: ۶۰ دقیقه

## مبحث ۱ — هدرهای امنیتی کلیدی

| Header | مقدار | محافظت از |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | MIME sniffing → XSS |
| `X-Frame-Options` | `DENY`/`SAMEORIGIN` | Clickjacking |
| `Strict-Transport-Security` | `max-age=31536000` | downgrade به HTTP |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | نشت URL در Referer |
| `Permissions-Policy` | `camera=()` | دسترسی APIهای حساس |
| `Content-Security-Policy` | `default-src 'self'` | XSS/injection |

## مبحث ۲ — Middleware سفارشی

```csharp
app.Use(async (context, next) =>
{
    context.Response.Headers["X-Content-Type-Options"] = "nosniff";
    context.Response.Headers["X-Frame-Options"] = "DENY";
    if (!app.Environment.IsDevelopment())
        context.Response.Headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains";
    await next();
});
```

**مهم:** قبل از `UseCors` و endpointها قرار بگیرد تا روی همهٔ responseها اعمال شود.

## مبحث ۳ — CORS درست

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("ClinicPolicy", policy => policy
        .WithOrigins("https://clinic.example.com")   // originهای مشخص
        .WithMethods("GET", "POST")
        .WithHeaders("Authorization", "Content-Type")
        .AllowCredentials());                          // فقط با origin مشخص!
});
app.UseCors("ClinicPolicy");
```

**قانون طلایی:** `AllowAnyOrigin()` + `AllowCredentials()` با هم = خطرناک (هر سایتی می‌تواند با credential کاربر request بزند). همیشه originهای مشخص.

## مبحث ۴ — ترتیب Middleware

```text
UseSecurityHeaders → UseCors → UseAuthentication → UseAuthorization → MapControllers
```

اگر CORS قبل از auth باشد، preflight OPTIONS بدون auth هم پاس می‌شود (درست است). اگر بعد باشد، preflight fail می‌شود.

## اشتباهات رایج
- `AllowAnyOrigin().AllowCredentials()`
- HSTS در development → localhost HTTPS مشکل می‌شود
- header بعد از `next()` → روی error responseها اعمال نمی‌شود (یا برعکس — باید قبل باشد)
- فراموش کردن `Content-Security-Policy`

## جمع‌بندی

`src/Program.cs` یک minimal API با security headers middleware و CORS policy محدود است. Build با `dotnet build` موفق.

**جلسهٔ بعدی:** session-141 — مدیریت Secrets

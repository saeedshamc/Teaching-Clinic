# جلسه ۱۱۶ — ASP.NET Core Identity Authentication

## اهداف یادگیری
- ASP.NET Core Identity چیست
- UserManager و SignInManager
- Register و Login flow
- Password policies
- Cookie-based authentication
- Protected endpoints

## پیش‌نیازها
- جلسهٔ ۱۱۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Identity چیست؟

ASP.NET Core Identity = full-featured membership system:
- User registration و login
- Password hashing و validation
- Role-based authorization
- External login providers
- Two-factor authentication

## ۲. Setup

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite(connectionString));

builder.Services.AddIdentity<IdentityUser, IdentityRole>(options =>
{
    options.Password.RequireDigit = true;
    options.Password.RequireLowercase = true;
    options.Password.RequireUppercase = true;
    options.Password.RequireNonAlphanumeric = true;
    options.Password.RequiredLength = 8;
})
.AddEntityFrameworkStores<AppDbContext>()
.AddDefaultTokenProviders();
```

## ۳. Register

```csharp
var user = new IdentityUser { UserName = email, Email = email };
var result = await _userManager.CreateAsync(user, password);

if (result.Succeeded) { /* success */ }
else { /* result.Errors */ }
```

## ۴. Login

```csharp
var result = await _signInManager.PasswordSignInAsync(
    email, password, rememberMe, lockoutOnFailure: false);

if (result.Succeeded) { /* logged in — cookie set */ }
else if (result.IsLockedOut) { /* account locked */ }
else { /* invalid credentials */ }
```

## ۵. Logout

```csharp
await _signInManager.SignOutAsync();
```

## ۶. Protected Endpoints

```csharp
[Authorize]  // requires authentication
[HttpGet("me")]
public IActionResult Me() => Ok(new { email = User.Identity.Name });
```

یا در Minimal API:
```csharp
app.MapGet("/protected", () => "Secret").RequireAuthorization();
```

## ۷. Password Policies

```csharp
options.Password.RequireDigit = true;
options.Password.RequiredLength = 8;
options.Password.RequireNonAlphanumeric = true;
options.Password.RequireUppercase = true;
options.Password.RequireLowercase = true;
options.Password.RequiredUniqueChars = 1;
```

## ۸. UserManager Methods

| Method | Purpose |
|---|---|
| `CreateAsync(user, password)` | Create user |
| `FindByEmailAsync(email)` | Find user |
| `CheckPasswordAsync(user, password)` | Verify password |
| `AddToRoleAsync(user, role)` | Add role |
| `GetRolesAsync(user)` | Get roles |

## ۹. SignInManager Methods

| Method | Purpose |
|---|---|
| `PasswordSignInAsync` | Login with password |
| `SignOutAsync` | Logout |
| `IsSignedIn(context)` | Check if signed in |

## ۱۰. Best Practices

- Strong password policies
- Lockout on failed attempts
- HTTPS only for auth
- Cookie security settings
- Two-factor authentication for sensitive apps

## ۱۱. پروژهٔ این جلسه

- Register/Login/Logout API
- Protected endpoint
- Password validation
- SQLite database

## جمع‌بندی
- Identity = membership system
- UserManager برای user ops
- SignInManager برای auth ops
- Cookie-based authentication
- جلسهٔ بعد: JWT Bearer

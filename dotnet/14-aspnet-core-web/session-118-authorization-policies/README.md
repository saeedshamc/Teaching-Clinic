# جلسه ۱۱۸ — Authorization Policies

## اهداف یادگیری
- Authorization vs Authentication
- Role-based authorization
- Policy-based authorization
- Custom authorization handlers
- Claims-based authorization
- Resource-based authorization

## پیش‌نیازها
- جلسهٔ ۱۱۷

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. Authentication vs Authorization

- **Authentication**: Who are you? (login)
- **Authorization**: What can you do? (permissions)

## ۲. Role-Based Authorization

```csharp
[Authorize(Roles = "Doctor")]
public IActionResult DoctorOnly() { }

[Authorize(Roles = "Doctor,Admin")]  // OR
public IActionResult DoctorOrAdmin() { }
```

## ۳. Policy-Based Authorization

```csharp
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdultOnly", policy =>
        policy.RequireClaim("age", "18", "19", "20", ...));

    options.AddPolicy("CanEditPatients", policy =>
        policy.RequireAssertion(context =>
            context.User.IsInRole("Doctor") ||
            context.User.HasClaim("permission", "edit_patients")));
});

// Usage
[Authorize(Policy = "AdultOnly")]
public IActionResult Adults() { }
```

## 4. Custom Authorization Requirement

```csharp
public class MinimumAgeRequirement : IAuthorizationRequirement
{
    public int MinimumAge { get; }
    public MinimumAgeRequirement(int minimumAge) => MinimumAge = minimumAge;
}

public class MinimumAgeHandler : AuthorizationHandler<MinimumAgeRequirement>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context, MinimumAgeRequirement requirement)
    {
        var ageClaim = context.User.FindFirst("age")?.Value;
        if (ageClaim != null && int.TryParse(ageClaim, out var age)
            && age >= requirement.MinimumAge)
            context.Succeed(requirement);
        return Task.CompletedTask;
    }
}

// Register
builder.Services.AddSingleton<IAuthorizationHandler, MinimumAgeHandler>();
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("MinimumAge18", policy =>
        policy.Requirements.Add(new MinimumAgeRequirement(18)));
});
```

## 5. Claims-Based Authorization

```csharp
// Check claims
context.User.HasClaim("permission", "edit_patients")
context.User.FindFirst("department")?.Value == "Cardiology"
```

## 6. Resource-Based Authorization

```csharp
public interface IAuthorizationService
{
    Task<AuthorizationResult> AuthorizeAsync(
        ClaimsPrincipal user, object resource, string policyName);
}

// Check ownership
if (patient.DoctorId != currentUserId)
    return Forbid();
```

## 7. Authorization in Minimal APIs

```csharp
app.MapGet("/admin", () => "Admin only")
    .RequireAuthorization("Admin");

app.MapGet("/doctor", () => "Doctor only")
    .RequireAuthorization(policy => policy.RequireRole("Doctor"));
```

## 8. Best Practices

- Use policies for complex rules
- Custom handlers for reusable logic
- Role-based for simple scenarios
- Claims for fine-grained permissions
- Resource-based for ownership checks

## 9. پروژهٔ این جلسه

- Policy-based authorization
- Custom authorization handler
- Role and claim checks
- Protected endpoints

## جمع‌بندی
- Authentication ≠ Authorization
- Roles = simple groups
- Policies = complex rules
- Custom handlers = reusable logic
- جلسهٔ بعد: SignalR

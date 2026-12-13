# جلسه ۱۰۶ — Authentication و Deployment در Blazor

## اهداف یادگیری
- AuthenticationStateProvider در Blazor
- AuthorizeRouteView و [Authorize]
- CascadingAuthenticationState
- Login/Logout flow
- Role-based authorization
- Deployment options

## پیش‌نیازها
- جلسهٔ ۱۰۵
- Security مبانی

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. AuthenticationStateProvider

```csharp
public class DemoAuthStateProvider : AuthenticationStateProvider
{
    private ClaimsPrincipal? _user;

    public override Task<AuthenticationState> GetAuthenticationStateAsync()
        => Task.FromResult(new AuthenticationState(_user ?? new ClaimsPrincipal(new ClaimsIdentity())));

    public void Login(string email, string role = "User")
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.Name, email),
            new Claim(ClaimTypes.Email, email),
            new Claim(ClaimTypes.Role, role)
        };
        _user = new ClaimsPrincipal(new ClaimsIdentity(claims, "demo"));
        NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
    }

    public void Logout()
    {
        _user = null;
        NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
    }
}
```

## ۲. Registration در Program.cs

```csharp
builder.Services.AddAuthorizationCore();
builder.Services.AddCascadingAuthenticationState();
builder.Services.AddScoped<AuthenticationStateProvider, DemoAuthStateProvider>();
```

## ۳. AuthorizeRouteView در Routes.razor

```razor
<Router AppAssembly="typeof(Program).Assembly">
    <Found Context="routeData">
        <AuthorizeRouteView RouteData="routeData" DefaultLayout="typeof(MainLayout)">
            <NotAuthorized>
                <LayoutView Layout="typeof(MainLayout)">
                    <p>Not authorized</p>
                    <a href="/login">Login</a>
                </LayoutView>
            </NotAuthorized>
        </AuthorizeRouteView>
    </Found>
</Router>
```

## ۴. [Authorize] Attribute

```razor
@page "/admin"
@attribute [Authorize]
@* Requires authentication *@

@page "/admin"
@attribute [Authorize(Roles = "Admin")]
@* Requires Admin role *@

@page "/profile"
@attribute [Authorize(Roles = "User,Admin")]
@* Requires User OR Admin role *@
```

## ۵. CascadingAuthenticationState در App.razor

```razor
<body>
    <CascadingAuthenticationState>
        <Routes />
    </CascadingAuthenticationState>
    <script src="_framework/blazor.web.js"></script>
</body>
```

## ۶. Login Flow

```razor
@page "/login"
@inject AuthenticationStateProvider AuthProvider
@inject NavigationManager Nav

<button @onclick="Login">Login</button>

@code {
    private async Task Login()
    {
        if (AuthProvider is DemoAuthStateProvider demo)
        {
            demo.Login("user@example.com", "User");
            Nav.NavigateTo("/", forceLoad: true);
        }
    }
}
```

## ۷. Access User Info

```razor
@inject AuthenticationStateProvider AuthStateProvider

@code {
    private ClaimsPrincipal? user;

    protected override async Task OnInitializedAsync()
    {
        var authState = await AuthStateProvider.GetAuthenticationStateAsync();
        user = authState.User;
    }
}
```

## ۸. Deployment Options

| Option | Description |
|---|---|
| **Azure App Service** | Managed hosting, easy deploy |
| **Docker** | Container, any cloud |
| **IIS** | Windows Server |
| **Self-hosted** | `dotnet run` یا service |
| **Static Web Apps** | WASM-only hosting |

## ۹. Publish Commands

```bash
# Framework-dependent
dotnet publish -c Release

# Self-contained
dotnet publish -c Release -r win-x64 --self-contained

# Docker
docker build -t myblazor .
docker run -p 8080:8080 myblazor
```

## ۱۰. Dockerfile Example

```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
WORKDIR /app
EXPOSE 8080

FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "MyApp.dll"]
```

## ۱۱. Best Practices

- AuthenticationStateProvider برای auth state
- [Authorize] برای route protection
- CascadingAuthenticationState برای cascading auth
- Secure cookies برای production auth
- HTTPS always
- Validate all user input

## جمع‌بندی
- AuthenticationStateProvider = auth state management
- [Authorize] = route protection
- CascadingAuthenticationState = cascading auth
- Deployment: Azure, Docker, IIS, self-hosted
- فاز ۷ تمام شد — ۱۶ جلسه MAUI/Blazor

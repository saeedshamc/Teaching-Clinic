# جلسه ۱۰۱ — Blazor Server در برابر WebAssembly

## اهداف یادگیری
- Blazor چیست — C# در browser
- Blazor Server vs WebAssembly vs Hybrid
- Render modes در .NET 8+
- ساختار پروژهٔ Blazor Web App
- Component model و routing

## پیش‌نیازها
- ASP.NET Core مبانی
- فاز ۷ (MAUI)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. Blazor چیست؟

Blazor = **Browser + .NET** — C# و Razor components در browser بدون JavaScript.

| Technology | Language | Runtime |
|---|---|---|
| Blazor Server | C# | Server-side .NET |
| Blazor WebAssembly | C# | WASM در browser |
| Blazor Hybrid | C# | Native app (MAUI) |

## ۲. Blazor Server

- UI روی server رندر می‌شود
- SignalR برای real-time updates
- نیاز به persistent connection
- کم‌حجم‌ترین download
- Latency بالاتر برای interaction

```csharp
// Program.cs
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();
```

## ۳. Blazor WebAssembly

- UI در browser با WASM اجرا می‌شود
- .NET runtime در browser
- بدون server connection بعد از load
- Download بزرگ‌تر (~2-5MB)
- Offline capable

```csharp
builder.Services.AddRazorComponents()
    .AddInteractiveWebAssemblyComponents();

app.MapRazorComponents<App>()
    .AddInteractiveWebAssemblyRenderMode();
```

## ۴. Render Modes (.NET 8+)

```razor
@rendermode InteractiveServer
@rendermode InteractiveWebAssembly
@rendermode InteractiveAuto  <!-- auto: WASM if possible, else Server -->
```

## ۵. ساختار پروژه

```
MyBlazorApp/
├── Components/
│   ├── App.razor           # Root HTML
│   ├── Routes.razor        # Router
│   ├── Layout/
│   │   ├── MainLayout.razor
│   │   └── NavMenu.razor
│   └── Pages/
│       ├── Home.razor
│       └── Counter.razor
├── wwwroot/               # Static files
├── Program.cs
└── MyBlazorApp.csproj
```

## ۶. Component Example

```razor
@page "/counter"
<PageTitle>Counter</PageTitle>
<h1>Counter</h1>
<p>Count: @count</p>
<button @onclick="Increment">+1</button>

@code {
    private int count = 0;
    private void Increment() => count++;
}
```

## ۷. Server vs WASM — مقایسه

| Feature | Server | WASM |
|---|---|---|
| Initial load | Fast | Slower (download) |
| Interaction latency | Network dependent | Instant |
| Server load | High | Low |
| Offline | No | Yes |
| Security | Code on server | Code visible |
| Use case | Dashboard, admin | Public sites, offline |

## ۸. InteractiveAuto — بهترین حالت

```razor
@rendermode InteractiveAuto
```

- اول Server render (fast initial)
- بعد WASM hydrate (fast interaction)
- Fallback به Server اگر WASM fail

## ۹. Best Practices

- Server برای apps با heavy server logic
- WASM برای public-facing، offline-capable
- InteractiveAuto برای best of both
- Components را small و reusable نگه دارید
- State management جدا از UI

## ۱۰. پروژهٔ این جلسه

یک Blazor Web App با:
- هر دو render modes
- Counter component
- Weather forecast demo
- Navigation با NavMenu

## جمع‌بندی
- Blazor = C# در browser
- Server = real-time، کم‌حجم
- WASM = offline، fast interaction
- Hybrid = native apps
- جلسهٔ بعد: Components و Parameters

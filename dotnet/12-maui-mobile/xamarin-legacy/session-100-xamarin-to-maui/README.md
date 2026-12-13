# جلسه ۱۰۰ — مهاجرت از Xamarin به MAUI

## اهداف یادگیری
- Process مهاجرت step-by-step
- Namespace mapping
- Navigation migration
- DependencyService → DI
- Custom Renderer → Handler
- Compatibility pack
- Testing strategy

## پیش‌نیازها
- جلسهٔ ۹۹

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. چرا مهاجرت؟

| Xamarin | MAUI |
|---|---|
| EOL 2024 | Active development |
| .NET Standard 2.0 | .NET 8/9/10 |
| Multi-project | Single Project |
| Slower performance | Better performance |
| Limited platform support | Android, iOS, macOS, Windows |

## ۲. Migration Timeline

```
Week 1: Setup new MAUI project
Week 2: Copy shared code, update namespaces
Week 3: Migrate navigation and services
Week 4: Platform-specific code and handlers
Week 5: Testing and store submission
```

## ۳. Namespace Mapping

| Xamarin.Forms | .NET MAUI |
|---|---|
| `Xamarin.Forms` | `Microsoft.Maui.Controls` |
| `Xamarin.Essentials` | `Microsoft.Maui.Essentials` |
| `Xamarin.Forms.Xaml` | `Microsoft.Maui.Controls.Xaml` |
| `Device.RuntimePlatform` | `DeviceInfo.Platform` |
| `DependencyService` | DI container |

## ۴. XAML Migration

```xml
<!-- Xamarin -->
<ContentPage xmlns="http://xamarin.com/schemas/2014/forms"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml">

<!-- MAUI -->
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml">
```

## ۵. Navigation Migration

```csharp
// Xamarin — NavigationPage
await Navigation.PushAsync(new DetailPage());
await Navigation.PopAsync();

// MAUI — Shell
await Shell.Current.GoToAsync("DetailPage");
await Shell.Current.GoToAsync("..");
```

## ۶. DependencyService → DI

```csharp
// Xamarin
var service = DependencyService.Get<IMyService>();

// MAUI — MauiProgram.cs
builder.Services.AddSingleton<IMyService, MyService>();

// Usage
var service = Services.GetRequiredService<IMyService>();
```

## ۷. Custom Renderer → Handler

```csharp
// Xamarin
public class MyEntryRenderer : EntryRenderer { /* ... */ }

// MAUI
public class CustomEntryHandler : EntryHandler { /* ... */ }
// یا
builder.ConfigureMauiHandlers(handlers =>
{
    handlers.AddHandler<Entry, CustomEntryHandler>();
});
```

## ۸. Compatibility Pack

```bash
dotnet add package Xamarin.Forms.Compatibility
```

Xamarin.Forms controls در MAUI project کار می‌کنند — برای migration تدریجی.

## ۹. Testing Strategy

1. Unit tests برای business logic
2. UI tests روی هر platform
3. Manual testing روی real devices
4. Beta testing با TestFlight/Google Play Internal
5. Store submission

## ۱۰. Common Issues

| Issue | Solution |
|---|---|
| XAML namespace error | Update xmlns to MAUI |
| Navigation not working | Use Shell navigation |
| DependencyService missing | Use DI container |
| Custom Renderer fails | Convert to Handler |
| Platform code missing | Create Platforms/ folder |

## ۱۱. Best Practices

- MAUI project جدید بسازید — Xamarin را update نکنید
- Code sharing بالا — بیشتر XAML compatible است
- DI برای services — نه DependencyService
- Handlers برای custom controls
- Complete migration — نه partial

## جمع‌بندی
- Xamarin → MAUI = recommended path
- Single project، better performance
- Namespace و API updates
- DI به‌جای DependencyService
- Handlers به‌جای Renderers
- فاز ۷ تمام شد — Blazor در فاز بعد

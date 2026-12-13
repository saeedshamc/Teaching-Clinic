# Xamarin.Forms → .NET MAUI Migration Guide

## Step-by-Step Migration

### ۱. Create New MAUI Project

```bash
dotnet new maui -n MyApp
```

### ۲. Copy Shared Code

```bash
# Copy XAML and C# files from Xamarin shared project
cp -r OldApp/Pages/* NewApp/Pages/
```

### ۳. Update Namespaces

| Xamarin.Forms | .NET MAUI |
|---|---|
| `Xamarin.Forms` | `Microsoft.Maui.Controls` |
| `Xamarin.Essentials` | `Microsoft.Maui.Essentials` |
| `Xamarin.Forms.Xaml` | `Microsoft.Maui.Controls.Xaml` |
| `DependencyService` | `Microsoft.Extensions.DependencyInjection` |
| `Device.RuntimePlatform` | `DeviceInfo.Platform` |
| `Device.BeginInvokeOnMainThread` | `MainThread.BeginInvokeOnMainThread` |
| `DependencyService.Get<T>()` | `Services.GetRequiredService<T>()` |

### ۴. XAML Changes

```xml
<!-- Before (Xamarin) -->
xmlns="http://xamarin.com/schemas/2014/forms"

<!-- After (MAUI) -->
xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
```

### ۵. App.xaml.cs Changes

```csharp
// Xamarin
public App()
{
    InitializeComponent();
    MainPage = new NavigationPage(new MainPage());
}

// MAUI
public App()
{
    InitializeComponent();
}
protected override Window CreateWindow(IActivationState? activationState)
    => new Window(new AppShell());
```

### ۶. Navigation Changes

```csharp
// Xamarin
await Navigation.PushAsync(new DetailPage());

// MAUI
await Shell.Current.GoToAsync("DetailPage");
```

### ۷. DependencyService → DI

```csharp
// Xamarin
var service = DependencyService.Get<IMyService>();

// MAUI — register in MauiProgram.cs
builder.Services.AddSingleton<IMyService, MyService>();

// Resolve
var service = Services.GetRequiredService<IMyService>();
```

### ۸. Custom Renderers → Handlers

```csharp
// Xamarin Custom Renderer
[assembly: ExportRenderer(typeof(MyEntry), typeof(MyEntryRenderer))]

// MAUI Handler
builder.ConfigureMauiHandlers(handlers =>
{
    handlers.AddHandler<Entry, CustomEntryHandler>();
});
```

### ۹. Platform Projects

Xamarin: `MyApp.Android/`, `MyApp.iOS/` — حذف می‌شوند.
MAUI: `Platforms/Android/`, `Platforms/iOS/` — single project.

### ۱۰. csproj Changes

```xml
<!-- Xamarin -->
<TargetFramework>netstandard2.0</TargetFramework>

<!-- MAUI -->
<TargetFrameworks>net10.0-android;net10.0-ios;net10.0-windows10.0.19041.0</TargetFrameworks>
<UseMaui>true</UseMaui>
<SingleProject>true</SingleProject>
```

## Compatibility Pack

```bash
dotnet add package Xamarin.Forms.Compatibility
```

برای migration تدریجی — Xamarin.Forms controls در MAUI کار می‌کنند.

## Testing Checklist

- [ ] All pages navigate correctly
- [ ] Data binding works
- [ ] Platform-specific code migrated
- [ ] Permissions work on all platforms
- [ ] App icons and splash screens updated
- [ ] Store listing updated

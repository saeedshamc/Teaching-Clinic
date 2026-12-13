# جلسه ۹۷ — MAUI Handlers و Customization

## اهداف یادگیری
- Handler architecture در MAUI
- Custom handler برای کنترل‌های موجود
- Effects برای platform behaviors
- Handler vs Custom Renderer (Xamarin legacy)
- Platform-specific code با partial classes

## پیش‌نیازها
- جلسهٔ ۹۶

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ۱. Handler چیست؟

MAUI هر control را به native view نگاشت می‌کند:

```
MAUI Control (cross-platform)
    ↓ Handler
Native View (Android View / iOS UIView / WinUI FrameworkElement)
```

هر control یک `IViewHandler` دارد که `CreatePlatformView()` را پیاده می‌کند.

## ۲. Custom Handler — مثال

```csharp
public static class CustomEntryHandler
{
    public static IViewBuilder UseCustomEntry(this IViewBuilder builder)
    {
        builder.ConfigureEntry((handler, view) =>
        {
            // Customize platform view
            if (handler.PlatformView is Android.Widget.EditText editText)
            {
                editText.SetHintTextColor(Android.Graphics.Color.Gray);
            }
        });
        return builder;
    }
}
```

## ۳. ثبت Handler در MauiProgram

```csharp
builder.ConfigureMauiHandlers(handlers =>
{
    handlers.AddHandler<Entry, CustomEntryHandler>();
});
```

## ۴. Effects — رفتارهای قابل اتصال

```csharp
public class ShadowEffect : RoutingEffect
{
    public static readonly BindableProperty RadiusProperty =
        BindableProperty.Create(nameof(Radius), typeof(float), typeof(ShadowEffect), 8f);
    public float Radius { get; set; }
    public ShadowEffect() : base($"{nameof(MyApp)}.{nameof(ShadowEffect)}") { }
}
```

```xml
<Border>
    <Border.Effects>
        <local:ShadowEffect Radius="10"/>
    </Border.Effects>
</Border>
```

## ۵. Platform-specific Code

```csharp
// MyService.cs (shared)
public partial class MyService
{
    public partial string GetPlatformName();
}

// MyService.Android.cs
public partial class MyService
{
    public partial string GetPlatformName() => "Android";
}

// MyService.iOS.cs
public partial class MyService
{
    public partial string GetPlatformName() => "iOS";
}
```

## ۶. Handler vs Custom Renderer

| Xamarin.Forms | .NET MAUI |
|---|---|
| Custom Renderer | Handler |
| Per-platform class | Single handler + platform checks |
| Complex lifecycle | Simplified |

## ۷. Modify existing handler

```csharp
builder.ConfigureMauiHandlers(handlers =>
{
    handlers.AddHandler<Border, BorderHandler>();
    // or append to existing
});
```

## ۸. Best Practices

- Handler برای تغییر ساختار native view
- Effect برای رفتارهای attachable
- Partial classes برای platform code
- Xamarin Custom Renderers → MAUI Handlers
- جلسهٔ بعد: Publishing

## جمع‌بندی
- Handler = MAUI's renderer system
- Effect = attachable platform behavior
- Partial classes برای platform-specific code
- مهاجرت از Xamarin: Renderer → Handler

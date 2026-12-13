# جلسه ۹۹ — Xamarin.Forms (Legacy)

## اهداف یاد_learning
- Xamarin.Forms چیست و چرا منسوخ شد
- ساختار پروژهٔ Xamarin.Forms
- Navigation، XAML، MVVM در Xamarin
- Xamarin.Essentials
- تفاوت با .NET MAUI
- مسیر مهاجرت

## پیش‌نیازها
- جلسهٔ ۹۸
- دانش Xamarin (اختیاری)

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ⚠️ Legacy Warning

**Xamarin.Forms در ۲۰۲۴ منسوخ (EOL) شد** — دیگر پشتیبانی نمی‌شود. .NET MAUI جایگزین رسمی است.

این جلسه برای فهم legacy code و مهاجرت است.

## ۱. Xamarin.Forms vs MAUI

| Feature | Xamarin.Forms | .NET MAUI |
|---|---|---|
| Status | EOL (2024) | Active |
| Project | Multi-project | Single Project |
| Namespace | `Xamarin.Forms` | `Microsoft.Maui.Controls` |
| Essentials | `Xamarin.Essentials` | `Microsoft.Maui.Essentials` |
| .NET version | .NET Standard 2.0 | .NET 8/9/10 |

## ۲. ساختار Xamarin Project

```
MyApp/
├── MyApp/              # Shared code (XAML + C#)
│   ├── App.xaml
│   ├── MainPage.xaml
│   └── Views/
├── MyApp.Android/      # Android project
├── MyApp.iOS/          # iOS project
└── MyApp.UWP/          # UWP project
```

## ۳. App.xaml

```xml
<Application xmlns="http://xamarin.com/schemas/2014/forms"
             x:Class="MyApp.App">
    <Application.Resources>
        <ResourceDictionary>
            <Color x:Key="Primary">#3498DB</Color>
        </ResourceDictionary>
    </Application.Resources>
</Application>
```

```csharp
public partial class App : Application
{
    public App()
    {
        InitializeComponent();
        MainPage = new NavigationPage(new MainPage());
    }
}
```

## ۴. Navigation

```csharp
// Push
await Navigation.PushAsync(new DetailPage());

// Pop
await Navigation.PopAsync();

// Modal
await Navigation.PushModalAsync(new ModalPage());
```

## ۵. XAML — تفاوت با MAUI

| Xamarin.Forms | MAUI |
|---|---|
| `http://xamarin.com/schemas/2014/forms` | `http://schemas.microsoft.com/dotnet/2021/maui` |
| `Xamarin.Forms` namespace | `Microsoft.Maui.Controls` |
| `Device.RuntimePlatform` | `DeviceInfo.Platform` |
| `DependencyService` | `Handler` / DI |

## ۶. Xamarin.Essentials → MAUI Essentials

```csharp
// Xamarin
var status = await Permissions.RequestAsync<Permissions.LocationWhenInUse>();

// MAUI — همان API، namespace جدید
var status = await Permissions.RequestAsync<Permissions.LocationWhenInUse>();
```

فقط namespace عوض می‌شود — API یکسان.

## ۷. چرا Xamarin Forms منسوخ شد؟

- Xamarin.company acquired by Microsoft
- Xamarin.Forms محدودیت‌های .NET Standard داشت
- MAUI = single project، performance بهتر، .NET جدید
- Xamarin.Android/iOS دیگر update نمی‌شوند

## ۸. مهاجرت به MAUI

```bash
# Xamarin → MAUI migration
# 1. Create new MAUI project
# 2. Copy shared code (XAML mostly compatible)
# 3. Update namespaces
# 4. Replace DependencyService with DI
# 5. Update csproj
```

ابزار: `dotnet new maui` + Xamarin.Forms Compatibility Pack

## ۹. Code Sharing

```xml
<!-- Xamarin shared -->
<ContentPage xmlns="http://xamarin.com/schemas/2014/forms">

<!-- MAUI shared -->
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui">
```

بیشتر XAML compatible است — فقط namespace عوض می‌شود.

## ۱۰. Best Practices برای Migration

- Xamarin code را MAUI project کپی کنید
- `Xamarin.Forms` → `Microsoft.Maui.Controls` replace
- `Xamarin.Essentials` → `Microsoft.Maui.Essentials`
- DependencyService → MAUI DI
- Custom Renderers → Handlers
- جلسهٔ بعد: جزئیات مهاجرت

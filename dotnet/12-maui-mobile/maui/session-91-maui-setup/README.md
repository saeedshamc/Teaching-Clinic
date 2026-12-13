# جلسه ۹۱ — MAUI Setup و اولین اپلیکیشن

## اهداف یادگیری
- .NET MAUI چیست و برای چه پلتفرم‌هایی
- نصب Workload های MAUI
- ساختار پروژهٔ MAUI Single Project
- MauiProgram و Dependency Injection
- Shell و اولین صفحه
- اجرا روی Windows/Android/iOS

## پیش‌نیازها
- فاز ۶ (desktop)
- Windows با Visual Studio 2022 + MAUI workload

## مدت زمان پیشنهادی
۵۰ دقیقه

---

## ⚠️ محدودیت پلتفرم

MAUI اپلیکیشن‌های native برای **Android, iOS, macOS, Windows** می‌سازد. هر platform نیاز به SDK جدا دارد:
- Windows: Visual Studio + MAUI workload
- Android: Android SDK + emulator
- iOS: macOS + Xcode (فقط روی مک)

## ۱. MAUI چیست؟

| Xamarin.Forms | .NET MAUI |
|---|---|
| Xamarin قدیمی | جانشین رسمی Xamarin.Forms |
| پروژهٔ جدا برای هر platform | Single Project |
| Xamarin.Essentials | Microsoft.Maui.Essentials |

## ۲. نصب Workload

```bash
# Windows
dotnet workload install maui maui-windows

# یا از Visual Studio Installer → .NET Multi-platform App UI
```

```bash
dotnet workload list  # بررسی نصب
```

## ۳. ساخت پروژه

```bash
dotnet new maui -n MyMauiApp
cd MyMauiApp
dotnet build -f net10.0-windows10.0.19041.0
dotnet build -f net10.0-android
```

## ۴. ساختار Single Project

```
MyMauiApp/
├── App.xaml / App.xaml.cs      # Application
├── AppShell.xaml               # Navigation shell
├── MainPage.xaml               # صفحهٔ اصلی
├── MauiProgram.cs              # DI setup
├── Resources/
│   ├── Styles/                 # XAML styles
│   ├── Fonts/
│   ├── Images/
│   ├── AppIcon/
│   └── Splash/
├── Platforms/                  # کد native per platform
│   ├── Android/
│   ├── iOS/
│   └── Windows/
└── MyMauiApp.csproj
```

## ۵. MauiProgram.cs — Dependency Injection

```csharp
public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder.UseMauiApp<App>()
               .ConfigureFonts(fonts =>
               {
                   fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular");
               });
        return builder.Build();
    }
}
```

MAUI از `Microsoft.Extensions.DependencyInjection` استفاده می‌کند — سرویس‌ها را اینجا ثبت کنید:

```csharp
builder.Services.AddSingleton<IProductService, ProductService>();
builder.Services.AddTransient<MainViewModel>();
```

## ۶. App.xaml — Entry Point

```csharp
public partial class App : Application
{
    public App() { InitializeComponent(); }

    protected override Window CreateWindow(IActivationState? activationState)
    {
        return new Window(new AppShell());
    }
}
```

## ۷. AppShell — Navigation Container

```xml
<Shell xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
       x:Class="MyApp.AppShell"
       Title="MyApp">
    <ShellContent Title="Home"
                  ContentTemplate="{DataTemplate local:MainPage}"
                  Route="MainPage" />
</Shell>
```

## ۸. MainPage — اولین صفحه

```xml
<ContentPage xmlns="..." x:Class="MyApp.MainPage" Title="Home">
    <VerticalStackLayout Padding="30" Spacing="20">
        <Label Text="Hello MAUI!" FontSize="32"/>
        <Button Text="Click" Clicked="OnClick"/>
    </VerticalStackLayout>
</ContentPage>
```

```csharp
private void OnClick(object sender, EventArgs e)
{
    DisplayAlert("Info", "Button clicked!", "OK");
}
```

## ۹. Platforms/ — کد Native

```
Platforms/
├── Android/     # MainActivity, MainApplication
├── iOS/         # AppDelegate, Info.plist
├── MacCatalyst/
└── Windows/     # App.xaml, Package.appxmanifest
```

معمولاً دست نمی‌زنید — MAUI template می‌سازد.

## ۱۰. اجرا

```bash
# Windows
dotnet build -f net10.0-windows10.0.19041.0
# یا از Visual Studio → Run

# Android (emulator لازم)
dotnet build -f net10.0-android
adb install bin/.../app.apk
```

## ۱۱. خطاهای رایج

| خطا | راه‌حل |
|---|---|
| `workload not installed` | `dotnet workload install maui` |
| `net10.0-ios needs macOS` | فقط روی مک build می‌شود |
| Resources missing | appicon.svg و splash.svg بسازید |
| XAML namespace error | `http://schemas.microsoft.com/dotnet/2021/maui` |

## جمع‌بندی
- MAUI = Xamarin.Forms جدید با Single Project
- MauiProgram برای DI
- Shell برای navigation
- Platforms/ برای native customization
- جلسهٔ بعد: XAML و Shell پیشرفته

# جلسه ۴ — اولین برنامهٔ کنسول و ساختار پروژه

## اهداف یادگیری
- ساختار یک پروژهٔ .NET را بشناسید
- `dotnet new/run/build/publish` را به‌کار ببرید
- محتوای `csproj` و `Program.cs` را بفهمید

## پیش‌نیازها
- جلسات ۱–۳

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. ساخت پروژه

```bash
dotnet new console -n MyApp     # پروژهٔ جدید
dotnet run --project MyApp     # اجرا
dotnet build MyApp             # کامپایل
dotnet publish MyApp -c Release # خروجی قابل انتشار
```

انواع دیگر: `dotnet new classlib` (کتابخانه)، `dotnet new web` (ASP.NET)، `dotnet new sln` (سولوشن).

## ۲. ساختار پروژه

```
MyApp/
├── MyApp.csproj      # تعریف پروژه (SDK-style)
├── Program.cs        # نقطهٔ ورود (top-level statements)
├── bin/              # خروجی build (gitignore)
└── obj/              # فایل‌های میانی (gitignore)
```

## ۳. `csproj` — قلب پروژه

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
```

- `TargetFramework`: نسخهٔ .NET (net10.0)
- `ImplicitUsings`: usingهای رایج خودکار
- `Nullable`: فعال‌سازی nullable reference types

## ۴. `Program.cs` — top-level statements

```csharp
Console.WriteLine("Hello");   // بدون کلاس/متد Main!
```

کامپایلر خودش `Main` را می‌سازد. برای پروژه‌های بزرگ می‌توانید صریح بنویسید:

```csharp
class Program { static void Main(string[] args) { } }
```

## ۵. چند فایل در یک پروژه

هر `.cs` در پوشهٔ پروژه کامپایل می‌شود — کلاس‌ها را در فایل‌های جداorganize کنید.

## خطاهای رایج
- اجرای `dotnet run` در پوشهٔ اشتباه → `--project` یا cd
- تغییر TFM بدون restore → `dotnet restore`
- `bin/obj` را دستی پاک کردن در حین build → بی‌خطر است، دوباره ساخته می‌شود

## جمع‌بندی
- csproj = تنظیمات پروژه؛ Program.cs = نقطهٔ ورود
- bin/obj خروجی‌اند و کامیت نمی‌شوند
- جلسهٔ بعد: متغیرها و انواع داده

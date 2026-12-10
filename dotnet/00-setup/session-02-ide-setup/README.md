# جلسه ۲ — IDE و تنظیم محیط توسعه

## اهداف یادگیری
- Visual Studio، VS Code و Rider را بشناسید و انتخاب کنید
- Workloadهای لازم را نصب کنید
- ابزارهای دیتابیس و دیباگ را راه‌اندازی کنید

## پیش‌نیازها
- جلسهٔ ۱ (SDK نصب‌شده)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. انتخاب IDE

| IDE | سیستم‌عامل | مناسب برای |
|---|---|---|
| **Visual Studio 2022/2026** | Windows | Full-stack، Designerها، IntelliTrace |
| **VS Code + C# Dev Kit** | همه | سبک، رایگان، Remote Development |
| **JetBrains Rider** | همه | Cross-platform قدرتمند، paid |

### Visual Studio Workloadها
در installer تیک بزنید:
- **.NET desktop development** (WinForms/WPF)
- **ASP.NET and web development**
- **Azure development** (اختیاری)
- برای MAUI: **.NET Multi-platform App UI**

### VS Code
افزونه‌ها:
- **C# Dev Kit** (Microsoft) — IntelliSense، Solution Explorer، Test Explorer
- **C#** (پایه، بدون Dev Kit)
- **.NET Install Tool**

## ۲. دیتابیس

- **SQL Server Express / LocalDB** — همراه Visual Studio نصب می‌شود
- **Azure Data Studio** یا **SQL Server Management Studio (SSMS)** برای مدیریت
- **DB Browser for SQLite** — رایگان و سبک
- **SQLite** نیازی به نصب ندارد (فایل‌محور)

## ۳. دیباگ

- `F5` اجرا با دیباگ / `Ctrl+F5` بدون دیباگ
- Breakpoint: کلیک روی حاشیهٔ خط
- **Immediate Window** و **Watch** برای بررسی متغیرها
- `dotnet-trace` و `dotnet-counters` برای پروفایل پیشرفته (فاز ۹)

## ۴. NuGet

- در IDE: راست‌کلیک روی project → Manage NuGet Packages
- در CLI: `dotnet add package <name>`

## خطاهای رایج
- Dev Kit نیازمند extension مجاز است → لایسنس/حساب Microsoft
- IntelliSense کار نمی‌کند → `dotnet restore` و reload window
- Workload MAUI حجم زیادی دارد (~۱۰GB)

## جمع‌بندی
- VS برای Windows recommended؛ VS Code برای cross-platform
- Workloadها را بر اساس پروژه نصب کنید
- جلسهٔ بعد: Git و مدیریت نسخه

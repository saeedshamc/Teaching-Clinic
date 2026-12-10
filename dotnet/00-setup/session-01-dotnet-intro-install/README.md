# جلسه ۱ — معرفی C# و .NET + نصب SDK

## اهداف یادگیری
- تفاوت .NET Framework، .NET Core و .NET مدرن را بفهمید
- .NET SDK را روی Windows/Linux/macOS نصب کنید
- اولین برنامهٔ کنسول را بسازید و اجرا کنید
- خطاهای رایج نصب را رفع کنید

## پیش‌نیازها
- دسترسی به اینترنت
- حدود ۲۰۰ مگابایت فضای خالی

## مدت زمان پیشنهادی
۶۰ دقیقه

---

## ۱. C# چیست؟

C# (سی‌شارپ) زبان اصلی اکوسیستم .NET است — تایپ‌استاتیک، شی‌گرا و کامپایل‌شونده. برای دسکتاپ (WPF/WinForms/WinUI)، وب (ASP.NET Core)، موبایل (MAUI)، API و سرویس‌های ابری استفاده می‌شود.

## ۲. تاریخچهٔ .NET

| نسخه | سال | وضعیت |
|---|---|---|
| .NET Framework 1.x–4.8 | ۲۰۰۲–۲۰۱۹ | فقط Windows — **Legacy** |
| .NET Core 1.0–3.1 | ۲۰۱۶–۲۰۲۰ | Cross-platform — منقضی |
| .NET 5+ | ۲۰۲۰–امروز | نام‌گذاری یکپارچه — فعلی |

از .NET 5 نام‌گذاری ساده شد: .NET 6، 8، 9، 10... نسخه‌های **LTS** (هر دو سال: ۶، ۸، ۱۰) و **STS** (سال‌های فرد: ۷، ۹).

## ۳. نصب SDK

### Windows
1. دانلود از [dotnet.microsoft.com/download](https://dotnet.microsoft.com/download)
2. نصب‌کنندهٔ x64 را اجرا کنید
3. یا باwinget: `winget install Microsoft.DotNet.SDK.10`

### Linux (Ubuntu/Debian)
```bash
wget https://dot.net/v1/dotnet-install.sh -O dotnet-install.sh
chmod +x dotnet-install.sh
./dotnet-install.sh --channel 10.0
export PATH="$HOME/.dotnet:$PATH"
```

### macOS
```bash
brew install --cask dotnet-sdk
# یا دانلود pkg از سایت رسمی
```

## ۴. تست نصب

```bash
dotnet --info        # اطلاعات کامل SDKها و Runtimeها
dotnet --version     # نسخهٔ SDK فعال
dotnet --list-sdks   # لیست SDKهای نصب‌شده
```

## ۵. اولین برنامه

```bash
dotnet new console -n HelloApp
cd HelloApp
dotnet run
```

خروجی: `Hello, World!`

## خطاهای رایج
- `dotnet: command not found` → PATH را بررسی کنید یا ترمینال را دوباره باز کنید
- چند SDK نصب → با `global.json` نسخه را pin کنید
- خطای NuGet restore → اتصال اینترنت/NuGet source را چک کنید

## جمع‌بندی
- .NET مدرن cross-platform و سریع است؛ Framework قدیمی فقط Windows
- `dotnet new/run/build` ابزار اصلی شماست
- جلسهٔ بعد: IDE و تنظیمات کامل محیط

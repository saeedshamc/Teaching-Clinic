# جلسه ۵۶ — مهاجرت به .NET مدرن (آخرین جلسهٔ فاز ۴)

## اهداف یادگیری
- .NET Remoting چیست و چرا حذف شد
- COM Interop و پتانسیل‌ها
- مسیر کامل مهاجرت از .NET Framework به .NET مدرن

## پیش‌نیازها
- جلسه‌های ۵۲–۵۵

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. .NET Remoting

```csharp
// قدیمی‌ترین روش communication بین .NET objects در processهای مختلف
// Well-known object یا client-activated object
// کاملاً منسوخ — در .NET Core وجود ندارد

// جایگزین: gRPC, ASP.NET Core Web API, SignalR
```

## ۲. COM Interop

```csharp
// استفاده از COM objects در .NET
// یا .NET objects به‌عنوان COM objects برای VB6/C++

// [ComVisible(true)]
// [Guid("...")]
// [InterfaceType(ComInterfaceType.InterfaceIsIDispatch)]
```

COM هنوز برای integration با VB6، Office، و Windows APIs استفاده می‌شود.

## ۳. Platform Invoke (P/Invoke)

```csharp
// فراخوانی native DLLs
[DllImport("user32.dll")]
static extern bool MessageBox(IntPtr hWnd, string text, string caption, uint type);
```

در .NET جدید هم کار می‌کند — برای Windows-only APIs.

## ۴. مسیر کامل مهاجرت

| مرحله | کار |
|---|---|
| ۱ | Inventory: چه techهایی استفاده می‌شود؟ |
| ۲ | Assessment: کدام compatible با .NET Core؟ |
| ۳ | .NET Standard libraries برای shared code |
| ۴ | Port کردن به .NET 8/9/10 |
| ۵ | Replace WebForms → ASP.NET Core |
| ۶ | Replace WCF → gRPC/Web API |
| ۷ | Replace Remoting → gRPC |
| ۸ | Replace BinaryFormatter → STJ |
| ۹ | Testing و deployment |

## ۵. ابزارهای Migration

- `.NET Upgrade Assistant` — Visual Studio extension
- `dotnet migrate` — CLI tool
- `try-convert` — community tool
- Azure Migrate — برای cloud

## ۶. جمع‌بندی فاز ۴

فاز ۴ شامل:
- `06-modern-csharp`: C# 9-12 features (sessions 46-51)
- `07-legacy-dotnet-framework`: .NET Framework legacy (sessions 52-56)
- `08-build-tools-nuget`: dotnet CLI, MSBuild, NuGet (sessions 57-59)

**فاز ۵** — Data Access و Networking (sessions 60-73)

## خطاهای رایج
- Remoting در .NET Core → وجود ندارد
- COM interop در non-Windows → محدود
- Migration بدون testing → bugs

## پایان فاز ۴

فاز ۴ کامل شد — C# مدرن + Legacy Framework + Build Tools.

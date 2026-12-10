# دورهٔ کامل C# و پلتفرم .NET — ۱۵۰ جلسه

> دورهٔ جامع آموزش C# و اکوسیستم .NET، از نصب SDK تا پروژه‌های نهایی Capstone. شامل مباحث مدرن (.NET 8/9/10) و تکنولوژی‌های قدیمی (.NET Framework، WebForms، WCF) با توضیح دلیل منسوخ شدن و جایگزین مدرن.

**وضعیت: در حال انجام** — ۱۵۰ جلسه در ۱۰ فاز.

---

## فازبندی

| فاز | پوشه | جلسات | موضوع |
|---|---|---|---|
| 1 | `00-setup` + `01-csharp-fundamentals` | ۱–۱۵ | راه‌اندازی + مبانی C# |
| 2 | `02-csharp-oop` + `03-collections-generics-linq` | ۱۶–۳۲ | شی‌گرایی + شن‌ها و LINQ |
| 3 | `04-exceptions-io-serialization` + `05-async-concurrency` | ۳۳–۴۵ | Exception، I/O و Async |
| 4 | `06-modern-csharp` + `07-legacy-dotnet-framework` + `08-build-tools-nuget` | ۴۶–۵۹ | C# مدرن + Legacy + Build |
| 5 | `09-data-access` + `10-networking-services` | ۶۰–۷۳ | دیتابیس + شبکه و سرویس‌ها |
| 6 | `11-desktop` | ۷۴–۹۰ | WinForms + WPF + WinUI 3 |
| 7 | `12-maui-mobile` + `13-blazor` | ۹۱–۱۰۶ | MAUI + Xamarin + Blazor |
| 8 | `14-aspnet-core-web` | ۱۰۷–۱۲۲ | ASP.NET Core کامل |
| 9 | `15-testing` + `16-architecture-patterns` + `17-clr-internals-performance` | ۱۲۳–۱۳۸ | تست + معماری + CLR |
| 10 | `18-security` + `19-devops-cloud` + `99-capstone-projects` | ۱۳۹–۱۵۰ | امنیت + DevOps + Capstone |

---

## فهرست کامل جلسات

### فاز ۱ — Setup و مبانی C# (۱–۱۵)
- ۰۱ معرفی C# و .NET + نصب SDK (`dotnet --info`)
- ۰۲ IDE و Workloadها + دیتابیس + NuGet
- ۰۳ Git، `.gitignore` و اولین push
- ۰۴ اولین برنامهٔ کنسول و ساختار پروژه
- ۰۵ متغیرها و انواع داده
- ۰۶ عملگرها و عبارت‌ها
- ۰۷ String و StringBuilder
- ۰۸ کنترل جریان (if/switch)
- ۰۹ حلقه‌ها
- ۱۰ متدها و پارامترها
- ۱۱ آرایه‌ها
- ۱۲ ورودی/خروجی کنسول
- ۱۳ Nullable Types
- ۱۴ Value Type در برابر Reference Type
- ۱۵ انواع متداول (DateTime/TimeSpan/Guid/var/dynamic)

### فاز ۲ — شی‌گرایی و LINQ (۱۶–۳۲)
- ۱۶ کلاس و آبجکت
- ۱۷ Constructor و Property
- ۱۸ Encapsulation
- ۱۹ ارث‌بری
- ۲۰ Polymorphism
- ۲۱ Interface
- ۲۲ Abstract و Sealed
- ۲۳ Enum و Struct
- ۲۴ Delegate و Event
- ۲۵ نمای کلی شن‌ها
- ۲۶ Dictionary/HashSet/Queue/Stack
- ۲۷ Generics
- ۲۸ IEnumerable و Iterator
- ۲۹ LINQ مبانی
- ۳۰ LINQ پیشرفته
- ۳۱ LINQ Query Syntax
- ۳۲ Comparer و Sorting

### فاز ۳ — Exception، I/O و Async (۳۳–۴۵)
- ۳۳ Exception مبانی
- ۳۴ Exception سفارشی
- ۳۵ File I/O
- ۳۶ Stream و Binary I/O
- ۳۷ JSON با System.Text.Json
- ۳۸ XML و Serialization (Legacy: BinaryFormatter)
- ۳۹ Task و ThreadPool
- ۴۰ async/await
- ۴۱ الگوهای غلط async و ConfigureAwait
- ۴۲ Thread و Locking
- ۴۳ Parallel و PLINQ
- ۴۴ Channels
- ۴۵ CancellationToken

### فاز ۴ — C# مدرن، Legacy و Build (۴۶–۵۹)
- ۴۶ Nullable Reference Types
- ۴۷ Record و init
- ۴۸ Pattern Matching
- ۴۹ Top-level statements و File-scoped namespace
- ۵۰ Primary Constructors و Collection Expressions
- ۵۱ Span/Memory و قابلیت‌های جدید
- ۵۲ نمای کلی .NET Framework و تاریخچه
- ۵۳ کالکشن‌های قدیمی (ArrayList/Hashtable)
- ۵۴ ADO.NET قدیمی (DataSet)
- ۵۵ WebForms/WCF/ASMX/Remoting
- ۵۶ مهاجرت به .NET مدرن
- ۵۷ dotnet CLI
- ۵۸ Solution/Project و MSBuild
- ۵۹ NuGet و انتشار پکیج

### فاز ۵ — دسترسی به داده و شبکه (۶۰–۷۳)
- ۶۰ ADO.NET مدرن
- ۶۱ Dapper
- ۶۲ EF Core: Setup و Model
- ۶۳ EF Core: Migration
- ۶۴ EF Core: روابط
- ۶۵ EF Core: کوئری
- ۶۶ EF Core: Performance
- ۶۷ SQL Server
- ۶۸ SQLite
- ۶۹ Repository با EF Core
- ۷۰ HttpClient
- ۷۱ Socket (TCP/UDP)
- ۷۲ gRPC
- ۷۳ Background Service و Worker

### فاز ۶ — دسکتاپ (۷۴–۹۰)
- **WinForms (۷۴–۷۹):** معرفی، کنترل‌ها و Event، Layout و Menu، Data Binding، Dialog و FileSystemWatcher، Best Practices
- **WPF (۸۰–۸۷):** XAML، کنترل‌ها و Panel، Data Binding، Command و MVVM، MVVM Toolkit، Style و Template، Navigation و Dialog، Performance
- **WinUI 3 (۸۸–۹۰):** معرفی، MVVM و Navigation، بسته‌بندی MSIX

### فاز ۷ — موبایل و Blazor (۹۱–۱۰۶)
- **MAUI (۹۱–۹۸):** Setup، XAML و Shell، Layout و کنترل‌ها، Navigation، Data Binding، Essentials، Handlers، انتشار
- **Xamarin Legacy (۹۹–۱۰۰):** Xamarin.Forms، مهاجرت به MAUI
- **Blazor (۱۰۱–۱۰۶):** Server در برابر WASM، Component، State، Form و Validation، JS Interop، Auth و Deployment

### فاز ۸ — ASP.NET Core (۱۰۷–۱۲۲)
- ۱۰۷ معرفی و Hosting
- ۱۰۸ Minimal API
- ۱۰۹ MVC
- ۱۱۰ Razor Pages
- ۱۱۱ Web API و Versioning
- ۱۱۲ Middleware
- ۱۱۳ Dependency Injection
- ۱۱۴ Configuration و Logging
- ۱۱۵ Model Validation
- ۱۱۶ Authentication با Identity
- ۱۱۷ JWT Bearer
- ۱۱۸ Authorization و Policy
- ۱۱۹ SignalR
- ۱۲۰ Caching و Response Compression
- ۱۲۱ Health Check و OpenAPI
- ۱۲۲ امنیت API

### فاز ۹ — تست، معماری و CLR (۱۲۳–۱۳۸)
- **Testing (۱۲۳–۱۲۸):** xUnit، Mocking، Unit Testing، Integration Testing، Testcontainers، TDD
- **Architecture (۱۲۹–۱۳۴):** Design Patterns (Creational/Structural/Behavioral)، Clean Architecture، CQRS و MediatR، DDD مقدمه، Vertical Slice
- **CLR (۱۳۵–۱۳۸):** CLR/JIT/GC، مدیریت حافظه، Profiling، BenchmarkDotNet

### فاز ۱۰ — امنیت، DevOps و Capstone (۱۳۹–۱۵۰)
- **Security (۱۳۹–۱۴۲):** Hashing و رمزنگاری، Security Header و CORS، مدیریت Secrets، OWASP
- **DevOps (۱۴۳–۱۴۷):** Docker، GitHub Actions، Publish و Deploy، Azure App Service، Monitoring و OpenTelemetry
- **Capstone (۱۴۸–۱۵۰):** اپ دسکتاپ، وب API با دیتابیس، Worker Service

---

## ساختار هر جلسه

```
session-XX-title/
├── README.md          # طرح درس کامل
├── src/               # کدهای قابل کامپایل
├── exercises/
│   └── EXERCISES.md   # تمرین‌ها
├── solutions/         # پاسخ کامل
└── project/
    ├── PROJECT.md     # صورت پروژه
    └── solution/      # پاسخ پروژه
```

## اجرای کد

```bash
cd <phase-folder>/<session-folder>/src
# اگر csproj دارد:
dotnet run
# یا برای چند فایل ساده:
dotnet run file.cs   # C# 10+ file-based apps
```

## نسخه‌ها

- **SDK:** .NET 10.0.300 (LTS)
- **C#:** 14
- **پوشهٔ قدیمی:** `legacy-reference/` شامل ۵۰ جلسهٔ دورهٔ قبلی C# (مرجع)

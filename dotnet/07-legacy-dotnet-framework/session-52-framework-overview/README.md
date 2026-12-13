# جلسه ۵۲ — نمای کلی .NET Framework (Legacy)

## اهداف یادگیری
- .NET Framework در برابر .NET Core/.NET جدید را بفهمید
- چرا .NET Framework هنوز مهم است
- تکنولوژی‌های legacy: WebForms, WCF, ASMX, Remoting
- مسیر مهاجرت به .NET مدرن

## پیش‌نیازها
- فاز ۴ (C# مدرن)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. تاریخچه

| نسخه | سال | نکته |
|---|---|---|
| .NET Framework 1.0 | ۲۰۰۲ | اولین نسخه — Windows-only |
| .NET Framework 4.8 | ۲۰۱۹ | آخرین نسخه — هنوز پشتیبانی می‌شود |
| .NET Core 1.0 | ۲۰۱۶ | cross-platform — جایگزین |
| .NET 5+ | ۲۰۲۰+ | .NET Core → .NET جدید |

## ۲. تفاوت‌های کلیدی

| .NET Framework | .NET جدید (5+) |
|---|---|
| Windows-only | Cross-platform |
| فقط Windows Forms/WPF | WinForms/WPF/MAUI/Blazor |
| .NET Framework BCL | .NET BCL (مشترک) |
| GAC (Global Assembly Cache) | NuGet packages |
| machine.config | appsettings.json |
| AppDomain | Process isolation |
| remoting, WCF, ASMX | gRPC, ASP.NET Core Web API |
| BinaryFormatter | System.Text.Json |

## ۳. چه زمانی .NET Framework هنوز استفاده می‌شود؟

- برنامه‌های قدیمی enterprise که migrate نشده‌اند
- WebForms قدیمی
- WCF services
- COM interop
- برنامه‌هایی که به Windows-only API نیاز دارند
- VB6/C++/CLI legacy

## ۴. تکنولوژی‌های Legacy

### WebForms
```csharp
// صفحهٔ .aspx با code-behind
public partial class Default : System.Web.UI.Page
{
    protected void Page_Load(object sender, EventArgs e)
    {
        Label1.Text = "Hello";
    }
}
```

### WCF (Windows Communication Foundation)
```csharp
[ServiceContract]
public interface IMyService
{
    [OperationContract]
    string GetData(int value);
}
```

### ASMX (ASP.NET Web Services)
```csharp
[WebService]
public class MyService : System.Web.Services.WebService
{
    [WebMethod]
    public string HelloWorld() => "Hello";
}
```

### Remoting
```csharp
// قدیمی‌ترین — object serialization بین processها
// کاملاً منسوخ — جایگزین: gRPC, REST
```

## ۵. Callectionهای قدیمی

```csharp
// System.Collections — non-generic
ArrayList, Hashtable, Queue, Stack, SortedList
// جایگزین: System.Collections.Generic — List<T>, Dictionary<K,V>
```

## ۶. مسیر مهاجرت

| از | به |
|---|---|
| .NET Framework 4.8 | .NET 8 (LTS) |
| WebForms | ASP.NET Core MVC/Razor Pages |
| WCF | gRPC یا ASP.NET Core Web API |
| ASMX | ASP.NET Core Web API |
| Remoting | gRPC |
| BinaryFormatter | System.Text.Json |
| ArrayList | List<T> |
| ADO.NET قدیمی | EF Core یا Dapper |

## ۷. آیا باید یاد بگیریم؟

**بله** — چون:
1. بسیاری از پروژه‌های enterprise هنوز روی .NET Framework هستند
2. درک legacy به درک بهتر مدرن کمک می‌کند
3. migration projectها نیاز به دانش هر دو دارند

**ولی** — برای پروژه‌های جدید، همیشه .NET مدرن را استفاده کنید.

## خطاهای رایج
- فکر کردن .NET Framework = .NET جدید → کاملاً متفاوت
- استفاده از BinaryFormatter → امنیت
- WebForms برای پروژهٔ جدید → ASP.NET Core بهتر است

## جمع‌بندی
- .NET Framework هنوز در enterprise استفاده می‌شود
- .NET جدید cross-platform و مدرن‌تر است
- تکنولوژی‌های legacy را بشناسید ولی برای جدید استفاده نکنید
- جلسهٔ بعد: کالکشن‌های قدیمی

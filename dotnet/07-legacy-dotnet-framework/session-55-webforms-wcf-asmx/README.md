# جلسه ۵۵ — WebForms/WCF/ASMX/Remoting

## اهداف یادگیری
- WebForms معماری و چرخهٔ حیات
- WCF سرویس‌ها و قراردادها
- چرا منسوخ شدند و جایگزین مدرن

## پیش‌نیازها
- جلسهٔ ۵۲، ۵۴

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. WebForms

```aspx
<%@ Page Language="C#" %>
<asp:TextBox ID="txtName" runat="server" />
<asp:Button ID="btnSubmit" runat="server" OnClick="btnSubmit_Click" Text="Submit" />
<asp:Label ID="lblResult" runat="server" />
```

```csharp
// Code-behind
public partial class Default : System.Web.UI.Page
{
    protected void btnSubmit_Click(object sender, EventArgs e)
    {
        lblResult.Text = $"Hello {txtName.Text}";
    }
}
```

**چرا منسوخ؟** ViewState سنگین، postback model قدیمی، tightly coupled به WebForms controls، برای تست.

**جایگزین:** ASP.NET Core MVC / Razor Pages / Blazor

## ۲. WCF — Windows Communication Foundation

```csharp
// Service Contract
[ServiceContract]
public interface ICalculator
{
    [OperationContract]
    double Add(double a, double b);

    [OperationContract]
    double Subtract(double a, double b);
}

// Implementation
public class CalculatorService : ICalculator
{
    public double Add(double a, double b) => a + b;
    public double Subtract(double a, double b) => a - b;
}
```

**Endpointها:** SOAP, REST, TCP, Named Pipes — یکی از مزیت‌های WCF انعطاف‌پذیری binding بود.

## ۳. WCF Binding Types

| Binding | Transport | Use Case |
|---|---|---|
| BasicHttpBinding | HTTP/SOAP | Interop با ASMX |
| WSHttpBinding | HTTP/SOAP | Security, Transactions |
| NetTcpBinding | TCP | High performance internal |
| NetNamedPipeBinding | Named Pipe | Same machine |
| NetMsmqBinding | MSMQ | Reliable messaging |

## ۴. جایگزین مدرن WCF

| WCF | Modern |
|---|---|
| SOAP services | ASP.NET Core Web API (REST) یا gRPC |
| NetTcpBinding | gRPC over HTTP/2 |
| Message security | ASP.NET Core middleware |
| Transactions | DTC یا saga pattern |

## ۵. ASMX — ASP.NET Web Services

```csharp
[WebService]
public class MyService : System.Web.Services.WebService
{
    [WebMethod]
    public string HelloWorld() => "Hello World";
}
```

قدیمی‌ترین — جایگزین: ASP.NET Core Web API.

## ۶. مقایسهٔ نسل‌ها

| Technology | سال | Status |
|---|---|---|
| ASMX | ۲۰۰۲ | Legacy |
| WebForms | ۲۰۰۲ | Legacy |
| WCF | ۲۰۰۶ | Legacy |
| ASP.NET MVC | ۲۰۱۰ | Maintenance |
| ASP.NET Core | ۲۰۱۶ | Modern |

## خطاهای رایج
- استفاده از WCF برای پروژهٔ جدید → gRPC یا Web API
- WebForms postback model → ASP.NET Core
- SOAP در برابر REST — SOAP هنوز برای enterprise interop

## جمع‌بندی
- WebForms → ASP.NET Core MVC/Razor Pages/Blazor
- WCF → gRPC یا Web API
- ASMX → Web API
- جلسهٔ بعد: Remoting و COM Interop

// جلسه ۵۵ — WebForms/WCF/ASMX/Remoting concepts
Console.WriteLine("=== WebForms Lifecycle (Conceptual) ===");
Console.WriteLine("1. Page_Load — first load یا postback");
Console.WriteLine("2. Control events — button click, etc.");
Console.WriteLine("3. ViewState — حفظ state بین postbackها");
Console.WriteLine("4. Render — HTML تولید می‌شود");

Console.WriteLine("\n=== WCF Service Contract (Conceptual) ===");
Console.WriteLine("[ServiceContract] — interface تعریف می‌کند");
Console.WriteLine("[OperationContract] — متدها");
Console.WriteLine("Binding — transport و security");
Console.WriteLine("Endpoint — address + binding + contract");

Console.WriteLine("\n=== ASMX (Legacy Web Services) ===");
Console.WriteLine("[WebService] class با [WebMethod] — قدیمی‌ترین");
Console.WriteLine("جایگزین: ASP.NET Core Web API");

Console.WriteLine("\n=== Remoting (Removed) ===");
Console.WriteLine("object serialization بین processها — در .NET Core نیست");
Console.WriteLine("جایگزین: gRPC یا Web API");

Console.WriteLine("\n=== Modern Equivalents ===");
Console.WriteLine("WebForms → ASP.NET Core MVC / Razor Pages / Blazor");
Console.WriteLine("WCF SOAP → ASP.NET Core Web API");
Console.WriteLine("WCF TCP → gRPC");
Console.WriteLine("ASMX → ASP.NET Core Web API");
Console.WriteLine("Remoting → gRPC");

var calc = new CalculatorService();
Console.WriteLine($"\nDemo: {calc.Add(5, 3)} + {calc.Subtract(10, 4)} = done");

public class CalculatorService
{
    public double Add(double a, double b) => a + b;
    public double Subtract(double a, double b) => a - b;
    public double Multiply(double a, double b) => a * b;
}

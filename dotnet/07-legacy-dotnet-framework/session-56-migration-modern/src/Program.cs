// جلسه ۵۶ — Remoting, COM Interop, Migration

Console.WriteLine("=== .NET Remoting (Removed) ===");
Console.WriteLine("Remoting existed in .NET Framework 1.x-4.x");
Console.WriteLine("Removed in .NET Core — use gRPC or Web API");

Console.WriteLine("\n=== COM Interop (Still Works on Windows) ===");
Console.WriteLine("COM objects can be used via ComImport attribute");
Console.WriteLine("Example: Office automation, VB6 integration");

Console.WriteLine("\n=== P/Invoke (Still Works) ===");
// P/Invoke example — کار می‌کند در .NET جدید
[System.Runtime.InteropServices.DllImport("kernel32.dll")]
static extern uint GetCurrentProcessId();
uint pid = GetCurrentProcessId();
Console.WriteLine($"Current PID: {pid}");

Console.WriteLine("\n=== Migration Checklist ===");
Console.WriteLine("1. Inventory technologies used");
Console.WriteLine("2. Check .NET Standard compatibility");
Console.WriteLine("3. Port to .NET 8/9/10");
Console.WriteLine("4. Replace WebForms → ASP.NET Core");
Console.WriteLine("5. Replace WCF → gRPC/Web API");
Console.WriteLine("6. Replace Remoting → gRPC");
Console.WriteLine("7. Replace BinaryFormatter → System.Text.Json");
Console.WriteLine("8. Test thoroughly");

Console.WriteLine("\n=== Phase 4 Complete ===");
Console.WriteLine("06-modern-csharp: sessions 46-51");
Console.WriteLine("07-legacy-dotnet-framework: sessions 52-56");
Console.WriteLine("08-build-tools-nuget: sessions 57-59 (next)");

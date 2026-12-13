// پاسخ پروژهٔ جلسه ۵۸ — Multi-project Solution
Console.WriteLine("=== Multi-project Solution ===");
Console.WriteLine("Structure:");
Console.WriteLine("  src/");
Console.WriteLine("    MyApp/     — console app");
Console.WriteLine("    MyLib/     — class library");
Console.WriteLine("  tests/");
Console.WriteLine("    MyApp.Tests/ — xunit tests");
Console.WriteLine("");
Console.WriteLine("Directory.Build.props:");
Console.WriteLine("  <TargetFramework>net10.0</TargetFramework>");
Console.WriteLine("  <Nullable>enable</Nullable>");
Console.WriteLine("  <ImplicitUsings>enable</ImplicitUsings>");
Console.WriteLine("");
Console.WriteLine("Build commands:");
Console.WriteLine("  dotnet build MySolution.sln");
Console.WriteLine("  dotnet test MySolution.sln");

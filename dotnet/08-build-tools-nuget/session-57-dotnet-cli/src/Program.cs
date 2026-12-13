// جلسه ۵۷ — dotnet CLI و ساختار پروژه
// این فایل نشان می‌دهد یک پروژهٔ واقعی چه ساختاری دارد

Console.WriteLine("=== dotnet CLI Commands ===");
Console.WriteLine("dotnet new console -n MyApp");
Console.WriteLine("dotnet build");
Console.WriteLine("dotnet run");
Console.WriteLine("dotnet test");
Console.WriteLine("dotnet publish -c Release");
Console.WriteLine("dotnet add package Newtonsoft.Json");

Console.WriteLine("\n=== Project Types ===");
Console.WriteLine("console, classlib, webapi, mvc, blazor, maui, wpf, winforms, xunit");

Console.WriteLine("\n=== .csproj Example ===");
Console.WriteLine("""
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
</Project>
""");

Console.WriteLine("\n=== Solution Structure ===");
Console.WriteLine("MySolution.sln");
Console.WriteLine("  src/MyApp/MyApp.csproj");
Console.WriteLine("  src/MyLib/MyLib.csproj");
Console.WriteLine("  tests/MyApp.Tests/MyApp.Tests.csproj");

Console.WriteLine("\n=== Build Output ===");
Console.WriteLine($"Running on: {Environment.OSVersion}");
Console.WriteLine($"Runtime: {Environment.Version}");

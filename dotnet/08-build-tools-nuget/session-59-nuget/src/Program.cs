// جلسه ۵۹ — NuGet Packages

Console.WriteLine("=== NuGet Commands ===");
Console.WriteLine("dotnet add package Newtonsoft.Json");
Console.WriteLine("dotnet remove package Newtonsoft.Json");
Console.WriteLine("dotnet list package");
Console.WriteLine("dotnet restore");
Console.WriteLine("dotnet pack -c Release");

Console.WriteLine("\n=== PackageReference ===");
Console.WriteLine("""
<ItemGroup>
  <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  <PackageReference Include="xunit" Version="2.9.0" />
</ItemGroup>
""");

Console.WriteLine("\n=== NuGet.config ===");
Console.WriteLine("""
<packageSources>
  <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
</packageSources>
""");

Console.WriteLine("\n=== Phase 4 Complete ===");
Console.WriteLine("06-modern-csharp: sessions 46-51 ✅");
Console.WriteLine("07-legacy-dotnet-framework: sessions 52-56 ✅");
Console.WriteLine("08-build-tools-nuget: sessions 57-59 ✅");
Console.WriteLine("");
Console.WriteLine("Next: Phase 5 — Data Access & Networking (sessions 60-73)");

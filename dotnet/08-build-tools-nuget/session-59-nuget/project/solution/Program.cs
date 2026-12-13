// پاسخ پروژهٔ جلسه ۵۹ — NuGet Package Library
Console.WriteLine("=== Creating a NuGet Package ===");
Console.WriteLine("");
Console.WriteLine("1. Create classlib:");
Console.WriteLine("   dotnet new classlib -n MyCompany.Utils");
Console.WriteLine("");
Console.WriteLine("2. Update .csproj:");
Console.WriteLine("""
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <PackageId>MyCompany.Utils</PackageId>
    <Version>1.0.0</Version>
    <Authors>My Company</Authors>
    <Description>Utility library</Description>
    <GeneratePackageOnBuild>true</GeneratePackageOnBuild>
  </PropertyGroup>
</Project>
""");
Console.WriteLine("3. Pack:");
Console.WriteLine("   dotnet pack -c Release");
Console.WriteLine("4. Install in another project:");
Console.WriteLine("   dotnet add package MyCompany.Utils --source ./bin/Release");

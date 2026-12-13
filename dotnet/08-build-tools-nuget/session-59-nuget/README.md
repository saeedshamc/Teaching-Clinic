# جلسه ۵۹ — NuGet Packages و Publishing (آخرین جلسهٔ فاز ۴)

## اهداف یادگیری
- NuGet چیست و چگونه کار می‌کند
- `dotnet add package` و version management
- ساخت و publish کردن NuGet package
- NuGet.config برای private feeds

## پیش‌نیازها
- جلسهٔ ۵۷، ۵۸

## مدت زمان پیشنهادی
۴۰ دقیقه

---

## ۱. NuGet چیست؟

NuGet = package manager برای .NET — مثل npm برای Node.js یا pip برای Python.

```bash
# add package
dotnet add package Newtonsoft.Json

# add specific version
dotnet add package Newtonsoft.Json --version 13.0.3

# remove
dotnet remove package Newtonsoft.Json

# list
dotnet list package
```

## ۲. .csproj با PackageReference

```xml
<ItemGroup>
  <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  <PackageReference Include="EntityFrameworkCore" Version="9.0.0" />
</ItemGroup>
```

## ۳. Package Versions

```xml
<!-- Exact version -->
<PackageReference Include="Newtonsoft.Json" Version="13.0.3" />

<!-- Version range -->
<PackageReference Include="Newtonsoft.Json" Version="[13.0.1,14.0.0)" />

<!-- Floating version -->
<PackageReference Include="Newtonsoft.Json" Version="13.0.*" />
```

## ۴. ساخت NuGet Package

```xml
<!-- MyLib.csproj -->
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <PackageId>MyCompany.MyLib</PackageId>
    <Version>1.0.0</Version>
    <Authors>My Company</Authors>
    <Description>A useful library</Description>
    <PackageLicenseExpression>MIT</PackageLicenseExpression>
    <PackageReadmeFile>README.md</PackageReadmeFile>
    <GeneratePackageOnBuild>true</GeneratePackageOnBuild>
  </PropertyGroup>
  
  <ItemGroup>
    <None Include="README.md" Pack="true" PackagePath="\" />
  </ItemGroup>
</Project>
```

```bash
dotnet pack -c Release
# Output: bin/Release/MyCompany.MyLib.1.0.0.nupkg
```

## ۵. NuGet.config

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
    <add key="my-company" value="https://nuget.mycompany.com/v3/index.json" />
  </packageSources>
  <packageSourceMapping>
    <packageSource key="nuget.org">
      <package pattern="*" />
    </packageSource>
    <packageSource key="my-company">
      <package pattern="MyCompany.*" />
    </packageSource>
  </packageSourceMapping>
</configuration>
```

## ۶. Package Restore

```bash
# restore از NuGet.config
dotnet restore

# restore specific project
dotnet restore src/MyApp

# restore با config
dotnet restore --configfile NuGet.config
```

## ۷. Package Vulnerabilities

```bash
# check vulnerabilities
dotnet list package --vulnerable

# audit
dotnet list package --include-transitive
```

## ۸. Common Packages

| Package | Purpose |
|---|---|
| Newtonsoft.Json | JSON serialization |
| EntityFrameworkCore | ORM |
| Dapper | Micro-ORM |
| Serilog | Logging |
| xunit | Testing |
| Moq | Mocking |
| FluentValidation | Validation |

## خطاهای رایج
- Version conflict → check dependency tree
- Package not found → private feed یا typo
- Restore fail → network یا NuGet.config
- Vulnerable package → update یا replace

## جمع‌بندی
- NuGet = package manager
- PackageReference در .csproj
- dotnet pack برای ساخت package
- NuGet.config برای feeds
- **فاز ۴ کامل شد** — C# مدرن + Legacy + Build Tools

## فاز ۵ — Data Access و Networking

جلسات ۶۰-۷۳: ADO.NET, Dapper, EF Core, HttpClient, Socket, gRPC, Background Services

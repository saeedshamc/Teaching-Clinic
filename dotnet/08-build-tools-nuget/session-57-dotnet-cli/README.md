# جلسه ۵۷ — dotnet CLI و ساختار پروژه

## اهداف یادگیری
- `dotnet` CLI commands
- ساختار Solution/Project
- `dotnet new`, `dotnet build`, `dotnet run`, `dotnet test`
- Global.json و NuGet.config

## پیش‌نیازها
- جلسهٔ ۴ (اولین برنامه)

## مدت زمان پیشنهادی
۴۵ دقیقه

---

## ۱. dotnet CLI Commands

```bash
# ایجاد پروژه
dotnet new console -n MyApp

# build
dotnet build

# اجرا
dotnet run

# test
dotnet test

# publish
dotnet publish -c Release

# add package
dotnet add package Newtonsoft.Json

# add reference
dotnet add reference ../OtherProject

# restore
dotnet restore

# clean
dotnet clean

# format
dotnet format
```

## ۲. Project Types

```bash
dotnet new console      # کنسول
dotnet new classlib     # کتابخانه
dotnet new webapi       # Web API
dotnet new mvc          # MVC
dotnet new blazorserver # Blazor Server
dotnet new blazorwasm   # Blazor WASM
dotnet new maui         # .NET MAUI
dotnet new wpf          # WPF
dotnet new winforms     # WinForms
dotnet new xunit        # xUnit test
dotnet new sln          # Solution
```

## ۳. Solution Structure

```
MySolution/
├── MySolution.sln
├── src/
│   ├── MyApp/
│   │   ├── MyApp.csproj
│   │   └── Program.cs
│   └── MyLib/
│       ├── MyLib.csproj
│       └── Class1.cs
└── tests/
    └── MyApp.Tests/
        ├── MyApp.Tests.csproj
        └── UnitTest1.cs
```

## ۴. .csproj File

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net10.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
    <Nullable>enable</Nullable>
  </PropertyGroup>
  <ItemGroup>
    <PackageReference Include="Newtonsoft.Json" Version="13.0.3" />
  </ItemGroup>
</Project>
```

## ۵. global.json

```json
{
  "sdk": {
    "version": "10.0.300",
    "rollForward": "latestFeature"
  }
}
```

پروژه را به SDK version خاص bind می‌کند.

## ۶. NuGet.config

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <add key="nuget.org" value="https://api.nuget.org/v3/index.json" />
  </packageSources>
</configuration>
```

## ۷. Build Configurations

```bash
dotnet build -c Debug      # debug build
dotnet build -c Release    # release build
dotnet publish -c Release -r win-x64 --self-contained
```

## ۸. dotnet tool

```bash
dotnet tool install -g dotnet-ef
dotnet ef migrations add InitialCreate
```

## خطاهای رایج
- `dotnet` not found → PATH یا install issue
- NuGet restore fail → network یا package version
- Project reference error → wrong path

## جمع‌بندی
- dotnet CLI برای همهٔ عملیات
- Solution = چند Project
- .csproj = project configuration
- global.json برای SDK version pinning
- جلسهٔ بعد: MSBuild و Build Pipeline
